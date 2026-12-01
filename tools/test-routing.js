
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
const expected = {
  'approve-yes': ['completion','final'],
  'approve-exception': ['completion','final'],
  'approve-exception-unknown': ['completion','final'],
  'approve-no': ['completion','partial'],
  'approve-unknown': ['completion'],
  sendback: ['sendback'],
  'sendback-initiate': ['sendback'],
  reject: ['reject']
};
const branches = {
  'approve-yes': ['op3','op10','save','bar-authorize','exceptions','notify'],
  'approve-exception': ['op3','op10','save','bar-authorize','exceptions','exception-auth','exception-ej'],
  'approve-exception-unknown': ['op3','op10','save','bar-authorize','exceptions'],
  'approve-no': ['bar-authorize','followup','notify'],
  sendback: ['op5','bar-authorize','navigate','notify'],
  'sendback-initiate': ['op5','bar-authorize','navigate','notify'],
  reject: ['op4','bar-authorize','followup','notify']
};
for (const scenario of config.scenarios) {
  const steps = flowIndex.steps.filter(s=>s.scenarios.includes(scenario.id));
  const opened = new Set(steps.map(s=>s.path.join('/')));
  const graph = context.layout.compute(config.root,opened,flows,index,true,config.review,scenario.values);
  const paths = Array.from(graph.nodes,n=>n.path);
  const expectedPaths = steps.map(s=>s.path.join('/'));
  assert.deepEqual(paths.filter(p=>p!=='@review').sort(), expectedPaths.sort(), scenario.id+' indexed path coverage');
  const direct = prefix=>Array.from(graph.nodes).filter(n=>n.path.startsWith(prefix+'/')&&n.path.split('/').length===prefix.split('/').length+1).map(n=>n.step.id);
  assert.deepEqual(direct('authorize'),['prepare','fetch','rekey','decide',...expected[scenario.id]],scenario.id+' direct steps');
  if(branches[scenario.id])assert.deepEqual(direct('authorize/'+expected[scenario.id].at(-1)),branches[scenario.id],scenario.id+' branch steps');
  for(const edge of graph.edges){
    assert.ok(paths.includes(edge.from.path)&&paths.includes(edge.to.path));
    assert.notEqual(edge.from.path,'@review');
    assert.notEqual(edge.to.path,'@review');
  }
  if(scenario.values.authorizerAction==='approve'){
    assert.deepEqual(direct('authorize/completion'),['fetch','allowed','type','remaining','overall','bar-response','result']);
    assert.deepEqual(direct('authorize/completion/remaining'),['queue-input','stage','path']);
    assert.ok(graph.edges.some(e=>e.from.path==='authorize/completion/remaining/path'&&e.to.path==='authorize/completion/overall'&&e.kind==='return'));
    assert.ok(!graph.nodes.some(n=>n.path.startsWith('authorize/completion/')&&index[n.step.node]?.effects?.includes('queue-write')));
  }
  if(scenario.values.authorizerAction==='sendBack'){
    assert.deepEqual(direct('authorize/sendback/navigate'),['find-task','variables','complete','destination',scenario.values.menuInitiation==='yes'?'capture':'initiate']);
    assert.deepEqual(direct('maker-rework'),['find','resume','restore','edit','next','resubmit']);
    assert.ok(graph.edges.some(e=>e.from.path==='authorize/sendback/notify'&&e.to.path==='maker-rework'&&e.kind==='handoff'));
    assert.ok(graph.nodes.some(n=>n.path==='maker-rework/resubmit'&&n.step.revisit==='maker-submit'));
    assert.ok(!graph.edges.some(e=>e.from.path==='maker-rework/resubmit')); // navigation link, never automatic execution
    const collapsed=context.layout.compute(config.root,new Set(),flows,index,true,config.review,scenario.values);
    assert.ok(collapsed.edges.some(e=>e.from.path==='authorize'&&e.to.path==='maker-rework'&&e.kind==='handoff'));
  } else assert.ok(!paths.some(p=>p.startsWith('maker-rework')));
  if(scenario.id==='reject'){
    const b='authorize/reject/bar-authorize';
    assert.deepEqual(direct(b),['fetch','allowed','queue-update','post']);
    assert.deepEqual(direct(b+'/post'),['skip-bpm','ej-update']);
    assert.ok(graph.edges.some(e=>e.from.path===b+'/post/ej-update'&&e.to.path==='authorize/reject/followup'&&e.kind==='return'));
    assert.ok(!paths.some(p=>p.startsWith('authorize/completion')||p.startsWith('authorize/sendback')||p.startsWith('maker-rework')));
    assert.ok(!graph.nodes.some(n=>n.path.startsWith('authorize/reject/')&&index[n.step.node]?.effects?.includes('bpm-advance')));
    assert.ok(!graph.edges.some(e=>e.kind==='handoff'));
  } else assert.ok(!paths.some(p=>p.startsWith('authorize/reject')));
  if(scenario.id==='approve-exception-unknown')assert.ok(!graph.edges.some(e=>e.from.path==='authorize/final/exceptions'));
  if(scenario.id==='approve-unknown')assert.ok(!graph.edges.some(e=>e.from.path==='authorize/completion/result'));
  assert.ok(graph.edges.some(e=>e.from.path==='checker/claim'&&e.to.path==='authorize'&&e.kind==='return'));
  console.log('PASS '+scenario.id);
}
