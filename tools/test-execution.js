'use strict';
// Deterministic V5 execution tests over the checked-in flow graph; no browser or external service.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const GbpExecution = require('../app/execution.js');
const root = path.resolve(__dirname, '..');
const readData = file => {
  const source = fs.readFileSync(path.join(root, 'data', file + '.js'), 'utf8');
  const match = source.match(/^registerData\("[^"]+", ([\s\S]*)\);\s*$/);
  assert.ok(match, file);
  return JSON.parse(match[1]);
};
const flows = new Map(fs.readdirSync(path.join(root, 'data/flows')).filter(x=>x.endsWith('.js'))
  .map(file=>[file.slice(0,-3),readData('flows/'+file.slice(0,-3))]));
const config = readData('graph-root');
const make = scenario => GbpExecution.create({root:config.root,scenario,loadFlow:async id=>flows.get(id),getFlow:id=>flows.get(id)});
const stepUntil = async (session, predicate, max=800) => {
  for(let i=0;i<max;i++) {
    const state=session.getState();
    if(predicate(state)) return state;
    if(['awaiting-evidence','ended','stopped'].includes(state.status)) return state;
    await session.next();
  }
  throw new Error('execution did not reach expected state');
};
(async()=>{
  const base=config.scenarios.find(s=>s.id===config.defaultScenario)||config.scenarios[0];
  const nested=make(base);
  await nested.start();
  assert.equal(nested.getState().currentPath,'maker-create');
  await nested.stepInto();
  assert.equal(nested.getState().stack.length,2);
  assert.equal(nested.getState().currentPath,'maker-create/api-6037');
  await nested.stepOut();
  assert.equal(nested.getState().stack.length,1);
  assert.equal(nested.getState().currentPath,'maker-submit');
  await nested.previous();
  assert.equal(nested.getState().currentPath,'maker-create/summary');
  await nested.next();
  assert.equal(nested.getState().stack.length,1,'forward must replay the saved frame state');

  const route=make({...base,values:{...base.values,financial:'yes',inLimit:'yes',menuInitiation:'yes'}});
  await route.start('maker-create');
  await stepUntil(route,s=>s.currentPath==='financial');
  await route.next();
  assert.equal(route.getState().currentPath,'limit');
  assert.equal(route.getState().variables.financial.value,'yes');
  assert.equal(route.getState().variables.financial.status,'DERIVED');
  route.setScenario({...base,values:{...base.values,financial:'no',inLimit:'yes',menuInitiation:'yes'}});
  assert.equal(route.getState().currentPath,'financial','changing an early gateway rewinds to the gateway');
  assert.equal(route.getState().progress.current,2);

  const unknown=make({...base,values:{...base.values,financial:'unknown'}});
  await unknown.start('maker-create');
  await stepUntil(unknown,s=>s.currentPath==='financial');
  await unknown.next();
  assert.equal(unknown.getState().status,'awaiting-evidence');
  assert.equal(unknown.getState().waiting.status,'UNKNOWN');
  unknown.chooseGate('financial','no');
  await unknown.next();
  assert.equal(unknown.getState().currentPath,'need');
  assert.equal(unknown.getState().variables.financial.status,'SIMULATED');

  const variableFlow={steps:[{id:'gate'}],routes:{entry:'gate',edges:[['gate','yes','yes']],gates:{gate:{key:'approvalCompleted',default:'yes',values:['yes','no']}},returns:[]}};
  const scoped=GbpExecution.create({root:'approval',scenario:{values:{approvalCompleted:'yes'}},loadFlow:async()=>variableFlow,getFlow:()=>variableFlow});
  await scoped.start('approval');await scoped.next();
  const approval=Object.values(scoped.getState().variables)[0];
  assert.equal(approval.producer,'AuthorizationCompletedCheckTransformer');
  assert.equal(approval.producerStatus,'DERIVED');
  assert.equal(approval.evidenceReference,'approveCheckResult');

  const fixtures={root:{steps:[{id:'call',detail:'child'},{id:'handoff',handoff:true}]},child:{steps:[{id:'a'},{id:'b'}]}};
  const synthetic=GbpExecution.create({root:'root',loadFlow:async id=>fixtures[id],getFlow:id=>fixtures[id]});
  await synthetic.start();
  await synthetic.stepOver();
  assert.equal(synthetic.getState().stack.length,1,'Step Over runs child summary and returns to parent');
  assert.equal(synthetic.getState().currentPath,'handoff');
  await synthetic.next();
  assert.equal(synthetic.getState().status,'awaiting-evidence');
  assert.equal(synthetic.getState().waiting.kind,'human-handoff');
  synthetic.stop();
  assert.equal(synthetic.getState().status,'stopped');
  synthetic.reset();
  assert.equal(synthetic.getState().status,'idle');
  console.log('PASS execution model: nested frames, route DAG, occurrence variables, rewind/replay, UNKNOWN wait, Step Over, handoff and lifecycle');
})().catch(error=>{console.error(error);process.exitCode=1;});
