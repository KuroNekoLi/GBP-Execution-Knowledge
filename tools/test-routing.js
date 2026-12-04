
'use strict';
// No browser or external dependency: verifies the selected graph projection.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const context = vm.createContext({});
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
vm.runInContext(read('app/layout.js') + '\nthis.layout = GraphLayout;', context);
function readData(file) {
  const match = read('data/' + file + '.js').match(/^registerData\("[^"]+", ([\s\S]*)\);\s*$/);
  assert.ok(match, file);
  return JSON.parse(match[1]);
}
const config = readData('graph-root');
const index = readData('catalog');
const flowIndex = readData('flow-index');
const flows = new Map(fs.readdirSync(path.join(root, 'data/flows')).filter(f=>f.endsWith('.js')).map(f=>[f.slice(0,-3),readData('flows/'+f.slice(0,-3))]));
const layout=context.layout;
const active=(g,p)=>g.nodes.some(n=>n.path===p&&!n.inactive);
const pathset=g=>Array.from(g.nodes,n=>n.path).sort();
for(const scenario of config.scenarios){
 const opened=new Set(flowIndex.steps.filter(s=>s.scenarios.includes(scenario.id)).map(s=>s.path.join('/')));
 const g=layout.compute(config.root,opened,flows,index,true,config.review,scenario.values);
 assert.deepEqual(pathset(g).filter(p=>p!=='@review'),Array.from(opened).sort(),scenario.id+' index coverage');
 const paths=new Set(pathset(g));
 for(const e of g.edges){assert.ok(paths.has(e.from.path)&&paths.has(e.to.path));assert.notEqual(e.from.path,'@review');assert.notEqual(e.to.path,'@review');}
 for(const item of g.nodes.filter(n=>n.dag)){
   const parent=item.path.slice(0,item.path.lastIndexOf('/'));
   for(const [a,b,value] of item.flow.routes.edges.filter(x=>x[0]===item.step.id)){
     const edge=g.edges.find(e=>e.from.path===item.path&&e.to.path===parent+'/'+b);
     assert.ok(edge,item.path+' -> '+b);assert.equal(edge.condition,value);
     if(value!==undefined)assert.equal(edge.dim,item.inactive||edge.to.inactive||value!==item.branchSelection);
   }
 }
 const init='maker-create/bpm-'+scenario.values.initializeApi;
 const conf='maker-submit/bpm-'+scenario.values.confirmApi+(scenario.values.confirmApi==='100030'?'/confirm-bpm':'');
 const auth='authorize/bpm-'+scenario.values.authorizeApi;
 assert.ok(active(g,init+'/end'));assert.ok(active(g,conf+'/boa-auth-002'));assert.ok(!active(g,conf+'/no-op3'));
 assert.ok(g.edges.some(e=>e.from.path===conf+'/no-approval-gate'&&e.to.path===conf+'/exception-ej'&&e.condition==='yes'));
 assert.ok(!g.edges.some(e=>e.from.path===conf+'/exception-end'&&e.to.path==='checker'));
 assert.equal(active(g,auth+'/ej019'),scenario.values.rekeyValidated==='yes');
 if(scenario.values.authorizeApi==='6039'){
   assert.equal(active(g,auth+'/final'),scenario.values.authorizerAction==='approve'&&scenario.values.approvalCompleted==='yes');
   assert.equal(active(g,auth+'/partial'),scenario.values.authorizerAction==='approve'&&scenario.values.approvalCompleted==='no');
   assert.equal(active(g,auth+'/reject'),scenario.values.authorizerAction==='reject');
   assert.equal(active(g,auth+'/sendback'),scenario.values.authorizerAction==='sendBack');
 }else assert.ok(!paths.has(auth+'/op10')&&!paths.has(auth+'/save'));
 if(scenario.values.authorizerAction==='sendBack'&&scenario.values.authorizeApi==='6039'){
   assert.ok(g.edges.some(e=>e.from.path===auth+'/sendback/end'&&e.to.path==='maker-rework'&&e.kind==='handoff'));
   assert.ok(!g.edges.some(e=>e.from.path==='maker-rework/resubmit'));
 }else assert.ok(!paths.has('maker-rework'));
 const alt=layout.compute(config.root,opened,flows,index,true,config.review,{...scenario.values,branchFocus:{[init+'/financial']:'yes',[init+'/limit-gate']:'no',[conf+'/no-create-gate']:'yes'},authorizationRequired:'no'});
 assert.deepEqual(pathset(alt),pathset(g));
 assert.ok(active(alt,init+'/limit-end')&&!active(alt,init+'/end')&&!active(alt,'maker-submit'));
 const alt2=layout.compute(config.root,opened,flows,index,true,config.review,{...scenario.values,authorizationRequired:'no',branchFocus:{[conf+'/no-create-gate']:'yes'}});
 assert.ok(active(alt2,conf+'/exception-end')&&!active(alt2,conf+'/no-op3')&&!active(alt2,'checker'));
 assert.equal(alt2.nodes.find(n=>n.path===conf+'/no-approval-gate').branchSelection,'no');
 console.log('PASS '+scenario.id);
}
console.log('PASS multi-route flows; stable nodes, distinct exits, independent gate choices');
