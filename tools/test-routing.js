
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
const collapsedCoverage=new Set();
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
 const allShared=Object.keys(config.sharedServices).map(id=>'@shared/'+id);
 const shared=layout.compute(config.root,new Set([...opened,...allShared]),flows,index,true,config.review,scenario.values,null,config.sharedServices);
 assert.deepEqual(Array.from(shared.logicalNodes,n=>n.path).sort(),pathset(g));
 const sig=e=>[e.from.path,e.to.path,e.kind,e.condition,e.dim].join('|');
 assert.deepEqual(Array.from(shared.logicalEdges,sig).sort(),Array.from(g.edges,sig).sort());
 const visualPaths=new Set(pathset(shared));
 const lookup=new Map(shared.nodes.flatMap(n=>[[n.path,n],...(n.aliases||[]).map(p=>[p,n])]));
 for(const [id,definition] of Object.entries(config.sharedServices)){
   const calls=g.nodes.filter(n=>n.step.shared===id);
   const canonical=shared.nodes.filter(n=>n.sharedDefinition===id);
   assert.equal(canonical.length,Number(calls.length>0));
   if(!calls.length)continue;
   const card=canonical[0];
   assert.deepEqual(Array.from(card.aliases).sort(),Array.from(calls,n=>n.path).sort());
   assert.equal(shared.nodes.filter(n=>n.sharedDetail===id).length,definition.details.length);
   for(const call of calls){
     assert.ok(!visualPaths.has(call.path),'no duplicate call card '+call.path);
     assert.equal(lookup.get(call.path),card);
   }
 }
 assert.equal(lookup.get(init+'/need'),lookup.get(conf+'/need'));
 assert.equal(lookup.get(init+'/prepare'),lookup.get(conf+'/prepare'));
 assert.equal(lookup.get(init+'/boa-auth-002'),lookup.get(conf+'/boa-auth-002'));
 assert.equal(lookup.get(init+'/boa-auth-002/fetch'),lookup.get(conf+'/boa-auth-002/fetch'));
 assert.ok(shared.edges.every(e=>e.kind!=='shared-call'));
 for(const e of g.edges){
   const from=lookup.get(e.from.path),to=lookup.get(e.to.path);
   assert.ok(from&&to,e.from.path+' or '+e.to.path+' missing');
   if(from===to)continue;
   assert.ok(shared.edges.some(v=>v.from===from&&v.to===to&&v.contexts?.some(c=>c.from===e.from.path&&c.to===e.to.path&&c.dim===e.dim)),sig(e));
 }
 if(scenario.values.authorizeApi==='6097')assert.ok(visualPaths.has(auth+'/sendback-navigate'));
 else assert.equal(lookup.get(init+'/navigate-existing'),lookup.get(auth+'/sendback/navigate'));
 const selectedIndex=flowIndex.steps.filter(e=>e.shared&&e.scenarios.includes(scenario.id));
 const partialOpened=new Set(['maker-create',init]);
 const partial=layout.compute(config.root,partialOpened,flows,index,true,config.review,scenario.values,null,config.sharedServices,selectedIndex);
 const service=partial.nodes.find(n=>n.path==='@shared/boa-auth-001');
 const local=partial.edges.find(e=>e.from===service&&e.to.path===init+'/menu');
 assert.ok(local,'AUTH001 → EJ003 missing');
 assert.equal(local.points.length,2,'local continuation is vertical');
 assert.equal(local.points[0].x,local.points[1].x);
 assert.equal(local.points[0].y,service.y+service.height+3);
 assert.equal(local.points[1].y,local.to.y-7);
 const hidden=partial.edges.find(e=>e.kind==='shared-collapsed'&&e.from.path==='maker-submit'&&e.to===service);
 assert.ok(hidden,'collapsed Confirm must link to shared AUTH001');
 assert.ok(hidden.contexts.some(c=>c.to===conf+'/need'&&c.collapsed));
 assert.ok(!partial.logicalEdges.some(e=>e.kind==='shared-collapsed'));
 const bothOpened=new Set([...partialOpened,'maker-submit','maker-submit/bpm-'+scenario.values.confirmApi,conf]);
 const both=layout.compute(config.root,bothOpened,flows,index,true,config.review,scenario.values,null,config.sharedServices,selectedIndex);
 assert.ok(both.edges.some(e=>e.to.path===service.path&&e.contexts?.some(c=>c.to===conf+'/need'&&!c.collapsed)));
 assert.ok(!both.edges.some(e=>e.kind==='shared-collapsed'&&e.to.path===service.path&&e.contexts.some(c=>c.to===conf+'/need')));
 assert.equal(both.nodes.filter(n=>n.path===service.path).length,1);
 // Exercise each API expanded alone. Every known, still-hidden caller of a visible
 // service must be reachable from its nearest collapsed ancestor; these are not logical edges.
 for(const path of [init,conf,auth,auth+'/final',auth+'/sendback']){
   const ancestors=path.split('/').map((_,i,a)=>a.slice(0,i+1).join('/'));
   const projection=layout.compute(config.root,new Set(ancestors),flows,index,true,config.review,scenario.values,null,config.sharedServices,selectedIndex);
   const logical=new Set(Array.from(projection.logicalNodes,n=>n.path));
   const logicalMap=new Map(projection.logicalNodes.map(n=>[n.path,n]));
   for(const card of projection.nodes.filter(n=>n.sharedDefinition)){
     const expected=selectedIndex.filter(x=>x.shared===card.sharedDefinition);
     assert.deepEqual(Array.from(card.callLinks,c=>c.path).sort(),expected.map(x=>x.path.join('/')).sort());
     for(const call of card.callLinks){
       assert.equal(call.collapsed,!logical.has(call.path));
       if(call.collapsed){
         const candidates=Array.from(logicalMap.values()).filter(n=>call.path.startsWith(n.path+'/')&&n.step.detail&&!n.open).sort((a,b)=>b.path.length-a.path.length);
         assert.ok(candidates.length,'collapsed caller needs an ancestor');
         assert.ok(projection.edges.some(e=>e.kind==='shared-collapsed'&&e.to===card&&e.contexts?.some(c=>c.from===candidates[0].path&&c.to===call.path&&c.collapsed)),card.path+' '+call.path);
         collapsedCoverage.add(card.sharedDefinition);
       }
     }
   }
   assert.ok(!projection.logicalEdges.some(e=>e.kind==='shared-collapsed'));
 }
 console.log('PASS '+scenario.id);
}
console.log('PASS multi-route flows; stable nodes, distinct exits, independent gate choices');

assert.deepEqual(Array.from(collapsedCoverage).sort(),Object.keys(config.sharedServices).sort());
console.log('PASS all six services: collapsed caller coverage, correct API version, independent execution graph');
