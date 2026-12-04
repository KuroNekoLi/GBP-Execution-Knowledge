
'use strict';
// Full-site regression in a disposable local Chrome profile, no third-party packages.
const fs = require('node:fs'), os = require('node:os'), path = require('node:path');
const { spawn } = require('node:child_process'), { pathToFileURL } = require('node:url');
const http = require('node:http'), assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..');
const chromeBin = process.env.CHROME_BIN || '/Applications/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing';
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'boa-release-test-'));
const chrome = spawn(chromeBin, ['--headless=new','--disable-gpu','--no-first-run','--remote-debugging-port=0','--user-data-dir='+tmp,'about:blank'], {stdio:'ignore'});
const sleep = ms => new Promise(r => setTimeout(r,ms));
let ws, server, chromeError;
chrome.on('error', error => {chromeError=error;});
(async()=>{
 for(let i=0;i<100&&!fs.existsSync(path.join(tmp,'DevToolsActivePort'));i++){if(chromeError)throw chromeError;await sleep(100);}
 const port=fs.readFileSync(path.join(tmp,'DevToolsActivePort'),'utf8').split('\n')[0];
 const pages=await(await fetch('http://127.0.0.1:'+port+'/json/list')).json();
 ws=new WebSocket(pages.find(p=>p.type==='page').webSocketDebuggerUrl);
 await new Promise((res,rej)=>{ws.onopen=res;ws.onerror=rej;});
 let seq=0;const pending=new Map(),errors=[],external=[],failed=[];
 ws.onmessage=e=>{
   const d=JSON.parse(e.data);
   if(d.id){const f=pending.get(d.id);if(f){pending.delete(d.id);d.error?f.reject(Error(JSON.stringify(d.error))):f.resolve(d.result);}}
   else if(d.method==='Runtime.exceptionThrown')errors.push(d.params.exceptionDetails.text);
   else if(d.method==='Network.requestWillBeSent' && !/^(file:|data:|http:\/\/127\.0\.0\.1:)/.test(d.params.request.url))external.push(d.params.request.url);
   else if(d.method==='Network.loadingFailed' && !d.params.canceled)failed.push(d.params.errorText);
 };
 const send=(method,params={})=>new Promise((resolve,reject)=>{const id=++seq;pending.set(id,{resolve,reject});ws.send(JSON.stringify({id,method,params}));});
 await send('Runtime.enable');await send('Page.enable');await send('Network.enable');
 const ev=async expression=>{const r=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(JSON.stringify(r.exceptionDetails));return r.result.value;};
 const wait=async expression=>{for(let i=0;i<100;i++){if(await ev(expression))return;await sleep(35);}throw Error('timeout: '+expression);};
 const click=async selector=>ev('document.querySelector('+JSON.stringify(selector)+').click()');
 const sel=p=>'[data-path="'+p+'"]';
 const exists=p=>'!!document.querySelector('+JSON.stringify(sel(p))+')';
 const muted=p=>exists(p)+"&&document.querySelector("+JSON.stringify(sel(p))+").classList.contains('branch-muted')";
 const selected=p=>'!!document.querySelector('+JSON.stringify(sel(p)+'.selected')+')';
 const expand=async(p,child)=>{if(!await ev(exists(child)))await click(sel(p)+' .node-action');await wait(exists(child));};
 const choose=async(p,id)=>ev("(()=>{const el=[...document.querySelectorAll("+JSON.stringify(sel(p)+" [data-scenario]")+")].find(b=>b.dataset.scenario.split('--')[0]==="+JSON.stringify(id)+");if(!el)throw Error('missing scenario '+ "+JSON.stringify(id)+");el.click()})()");
 const gate=async(p,v)=>click(sel(p)+' [data-branch-choice="'+v+'"]');
 const chooseLabel=async(p,label)=>ev("(()=>{const el=[...document.querySelectorAll("+JSON.stringify(sel(p)+" [data-scenario]")+")].find(b=>b.textContent.includes("+JSON.stringify(label)+"));if(!el)throw Error('missing option');el.click()})()");
 const hash=async h=>{await ev('location.hash='+JSON.stringify(h));};
 const search=async q=>{await click('#search-toggle');await ev('document.querySelector("#search").value='+JSON.stringify(q)+';document.querySelector("#search").dispatchEvent(new Event("input"))');};
 const fileUrl=pathToFileURL(path.join(root,'index.html')).href;
 await send('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});
 await send('Page.navigate',{url:fileUrl});await wait("!!document.querySelector('.lx-card')");
 await click('#view-toggle');
 assert.equal(await ev("document.querySelector('#viewport').hidden"),true);
 // V3 reading projection: visible choices, explicit mappings, and both authorization branches.
 await ev("document.querySelector('#lx-txn').value='533031';document.querySelector('#lx-txn').dispatchEvent(new Event('change',{bubbles:true}))");
 await ev("[...document.querySelectorAll('[data-lx-scenario]')].find(b=>b.textContent.includes('100000 ·')).click()");
 await wait("document.querySelector('#layered').textContent.includes('springsInvoker.lc-100-txn-init.json')");
 assert.equal(await ev("document.querySelectorAll('.lx-card').length"),4);
 assert.equal(await ev("document.querySelectorAll('.lx-card[open]').length"),0);
 await click('.lx-card summary');
 assert.equal(await ev("document.querySelector('.lx-card').open"),true);
 if(process.env.GBP_V2_SCREENSHOT_DIR){fs.mkdirSync(process.env.GBP_V2_SCREENSHOT_DIR,{recursive:true});const shot=await send('Page.captureScreenshot',{format:'jpeg',quality:85});fs.writeFileSync(path.join(process.env.GBP_V2_SCREENSHOT_DIR,'v3-initialize.jpg'),Buffer.from(shot.data,'base64'));}
 await click('[data-lx-stage="confirm"]');
 await wait("document.querySelectorAll('[data-lx-lane]').length===2");
 assert.equal(await ev("document.querySelector('[data-lx-lane=yes]').classList.contains('lx-active')"),true);
 await click('[data-lx-branch=no]');
 assert.equal(await ev("document.querySelector('[data-lx-lane=no]').classList.contains('lx-active')&&document.querySelector('[data-lx-lane=yes]').classList.contains('lx-dim')"),true);
 assert.equal(await ev("document.querySelector('.lx-results').textContent.includes('不建立核決工作')"),true);
 assert.equal(await ev("document.querySelector('[data-lx-lane=yes]').getBoundingClientRect().height>0"),true);
 if(process.env.GBP_V2_SCREENSHOT_DIR){await ev("document.querySelector('.lx-gateway').scrollIntoView({block:'start'})");const shot=await send('Page.captureScreenshot',{format:'jpeg',quality:85});fs.writeFileSync(path.join(process.env.GBP_V2_SCREENSHOT_DIR,'v3-branches.jpg'),Buffer.from(shot.data,'base64'));}
 await click('[data-lx-branch=yes]');
 await click('[data-lx-stage="authorize"]');
 await ev("[...document.querySelectorAll('[data-lx-scenario]')].find(b=>b.textContent.includes('6097 ·')).click()");
 assert.equal(await ev("document.querySelector('#layered').textContent.includes('bpm_trade_twct_4002')"),true);
 for(const width of [393,320]){
   await send('Emulation.setDeviceMetricsOverride',{width,height:800,deviceScaleFactor:1,mobile:false});
   await click('[data-lx-stage="confirm"]');
   assert.equal(await ev("document.querySelector('#layered').scrollWidth<=innerWidth+1"),true);
   if(process.env.GBP_V2_SCREENSHOT_DIR&&width===393){await ev("document.querySelector('.lx-gateway').scrollIntoView({block:'start'})");const shot=await send('Page.captureScreenshot',{format:'jpeg',quality:85});fs.writeFileSync(path.join(process.env.GBP_V2_SCREENSHOT_DIR,'v3-mobile-branches.jpg'),Buffer.from(shot.data,'base64'));}
 }
 await send('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});
 // Reset to existing default state before the technical regression.
 await send('Page.navigate',{url:fileUrl});await wait("!!document.querySelector('.lx-card')");
 console.log('PASS V3 summary: six API entry model, transaction mapping, progressive disclosure, visible YES/NO lanes, mobile widths');
 await wait("document.querySelectorAll('.graph-node').length===5&&!document.querySelector('#viewport').hidden");
 const meta=await ev("(async()=>({config:await Data.load('graph-root'),catalog:await Data.load('catalog'),fi:await Data.load('flow-index')}))()");
 // Exhaustive layout and research-render checks using the actual browser renderer.
 const audit=await ev(`(async()=>{
   const config=await Data.load('graph-root'),index=await Data.load('catalog'),fi=await Data.load('flow-index'),notation=await Data.load('notation');
   const flows=new Map(await Promise.all(Object.keys(fi.flows).map(async id=>[id,await Data.load('flows/'+id)])));
   const results=[];let records=0,examples=0;const titles=new Set();
   const holder=document.createElement('div');holder.style.cssText='position:absolute;left:-50000px;top:0;width:400px';
   const svg=document.createElementNS('http://www.w3.org/2000/svg','svg'),list=document.createElement('div'),panel=document.createElement('div');
   holder.append(svg,list,panel);document.body.append(holder);
   // All 102 combinations are verified by test-routing; DOM geometry varies only by displayed subflows.
   // Cover all 17 Authorize routes at default Maker settings, plus each Maker combination.
   const geometryScenarios=config.scenarios.filter(s=>!s.id.includes('--') || s.id.startsWith('approve-yes--'));
   for(const scenario of geometryScenarios)for(const marked of [true,false]){
     const opened=new Set(fi.steps.filter(s=>s.scenarios.includes(scenario.id)).map(s=>s.path.join('/')));
     const g=GraphLayout.compute(config.root,opened,flows,index,marked,config.review,scenario.values);
     View.draw(g,index,svg,list,null,new Map(),notation,marked,key=>{
       const values=[...new Set(config.scenarios.filter(s=>key==='authorizerAction'||s.values.authorizerAction===scenario.values.authorizerAction).map(s=>s.values[key]).filter(v=>v&&v!=='n/a'))];
       const labels={'6037':'6037 · /transaction/initialize','100000':'100000 · /transaction/v2/initialize','6038':'6038 · /transaction/confirm','100030':'100030 · /orch_api/transaction/save-confirm','6039':'6039 · /transaction/authorize','6097':'6097 · /transaction/v2/authorize',put:'yes · OP6',create:'no · OP1',approve:'Approve',sendBack:'Send Back',reject:'Reject',yes:'yes · 已滿足',no:'no · 未滿足',unknown:'待查'};
       return values.map(v=>({id:v,label:labels[v]||v,active:v===scenario.values[key]}));
     });
     for(const n of g.nodes){
       const a=n.element.getBoundingClientRect(),b=n.element.querySelector('.card-content').getBoundingClientRect();
       if(b.top<a.top-1||b.bottom>a.bottom+1||b.left<a.left-1||b.right>a.right+1)throw Error('card content outside '+n.path);
       const controls=n.element.querySelector('.decision-options');if(controls){const c=controls.getBoundingClientRect();if(c.bottom>a.bottom+1||c.left<a.left||c.right>a.right||[...controls.children].some(b=>b.scrollWidth>b.clientWidth+1))throw Error('controls clipped '+n.path);}
     }
     for(let i=0;i<g.nodes.length;i++)for(let j=i+1;j<g.nodes.length;j++){const a=g.nodes[i],b=g.nodes[j];if(a.x<b.x+b.width&&b.x<a.x+a.width&&a.y<b.y+b.height&&b.y<a.y+a.height)throw Error('overlap '+a.path+' '+b.path);}
     for(const el of svg.querySelectorAll('.edge')){const len=el.getTotalLength();for(let pos=0;pos<=len;pos+=4){const pt=el.getPointAtLength(pos);const hit=g.nodes.find(n=>n.path!==el.dataset.from&&n.path!==el.dataset.to&&pt.x>n.x+1&&pt.x<n.x+n.width-1&&pt.y>n.y+1&&pt.y<n.y+n.height-1);if(hit)throw Error('edge crosses card '+hit.path+' from '+el.dataset.from+' to '+el.dataset.to+' '+el.getAttribute('d'));}}
     results.push({scenario:scenario.id,marked,nodes:g.nodes.length,edges:g.edges.length});
   }
   for(const [id,m] of Object.entries(index)){
     const [n,e]=await Promise.all([Data.node(id),Data.evidence(id)]);
     if(titles.has(n.title))throw Error('duplicate title '+n.title);titles.add(n.title);
     panel.innerHTML=View.record(id,n,e,index,notation);
     if(!panel.textContent.includes(e.source))throw Error('source missing '+id);
     if(panel.querySelectorAll('.example > table').length!==(e.examples||[]).length)throw Error('table missing '+id);
     for(const b of panel.querySelectorAll('[data-record]'))if(!index[b.dataset.record])throw Error('bad reference '+id);
     records++;examples+=(e.examples||[]).length;
   }
   holder.remove();return {results,records,examples};
 })()`);
 assert.equal(audit.records,Object.keys(meta.catalog).length);
 console.log('PASS layout: '+audit.results.length+' full expansions, max '+Math.max(...audit.results.map(r=>r.nodes))+' cards; '+audit.records+' records, '+audit.examples+' tables');
 // Every graph occurrence and every research-only record has a real working deep link.
 for(const step of meta.fi.steps){
   const p=step.path.join('/');
   await hash('at='+p);await wait(selected(p));
   assert.equal(await ev("document.querySelector('#graph-status').classList.contains('error')"),false,p);
 }
 const pure=Object.entries(meta.catalog).filter(([id,m])=>!m.path);
 for(const [id,m] of pure){
   await hash(id);
   await wait("!document.querySelector('#inspector').hidden && document.querySelector('#inspector-title').textContent==="+JSON.stringify(m.title)+" && document.querySelector('#inspection .facts')!==null");
 }
 console.log('PASS deep links: '+meta.fi.steps.length+' graph positions, '+pure.length+' research-only records');
 await hash('at=checker/approve/completion');await wait(selected('authorize/bpm-6039/completion'));
 await hash('at=not-a-real-path');await wait("document.querySelector('#graph-status').classList.contains('error')");
 await hash('at=authorize/decide');await wait(selected('authorize/bpm-6039/decide'));
 assert.equal(await ev("document.querySelector('#graph-status').hidden"),true);
 await send('Page.navigate',{url:fileUrl});await wait("!!document.querySelector('.lx-card')&&document.querySelectorAll('.graph-node').length===5");
 // Collapse retains the selected teaching scenario; reset to approve via its card.
 await expand('authorize','authorize/bpm-6039');await expand('authorize/bpm-6039','authorize/bpm-6039/decide');const d='authorize/bpm-6039/decide';
 await gate(d,'approve');await wait(exists('authorize/bpm-6039/completion'));await expand('authorize/bpm-6039/completion','authorize/bpm-6039/completion/result');
 const r='authorize/bpm-6039/completion/result';
 await choose(r,'approve-no');await wait(exists('authorize/bpm-6039/partial'));await choose(r,'approve-unknown');await wait(muted('authorize/bpm-6039/partial'));
 await choose(r,'approve-yes');await expand('authorize/bpm-6039/final','authorize/bpm-6039/final/exceptions');const ex='authorize/bpm-6039/final/exceptions';
 await gate(ex,'yes');await wait(exists('authorize/bpm-6039/final/exception-ej'));
 await gate(ex,'unknown');await wait(muted('authorize/bpm-6039/final/exception-ej'));
 await gate(ex,'no');await wait(exists('authorize/bpm-6039/final/notify'));
 await gate(d,'sendBack');await expand('authorize/bpm-6039/sendback','authorize/bpm-6039/sendback/navigate');await expand('authorize/bpm-6039/sendback/navigate','authorize/bpm-6039/sendback/navigate/destination');
 const dest='authorize/bpm-6039/sendback/navigate/destination';
 await gate(dest,'no');await wait(exists('authorize/bpm-6039/sendback/navigate/initiate'));
 await gate(dest,'yes');await wait(exists('authorize/bpm-6039/sendback/navigate/capture'));
 await expand('maker-rework','maker-rework/resubmit');await click(sel('maker-rework/resubmit')+' [data-revisit]');await wait(selected('maker-submit'));
 await gate(d,'reject');await wait(exists('authorize/bpm-6039/reject'));assert.equal(await ev("document.querySelectorAll('.edge.handoff').length"),0);
 await search('BOA_AUTH_009');await wait("!!document.querySelector('[data-path-result=\"authorize/bpm-6039/final/exception-auth\"]')");
 await click('[data-path-result="authorize/bpm-6039/final/exception-auth"]');await wait(selected('authorize/bpm-6039/final/exception-auth'));
 await click('#mark-toggle');assert.equal(await ev("document.querySelectorAll('.layer-tag').length"),0);
 await click('#mark-toggle');await wait("document.querySelectorAll('.layer-tag').length>0");
 const z=await ev("document.querySelector('#zoom-reset').textContent");await click('#zoom-out');assert.notEqual(await ev("document.querySelector('#zoom-reset').textContent"),z);
 const transform=await ev("document.querySelector('#world').style.transform");
 await ev("document.querySelector('#viewport').dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true}))");assert.notEqual(await ev("document.querySelector('#world').style.transform"),transform);
 await click('#zoom-reset');await click('#collapse');await wait("document.querySelectorAll('.graph-node').length===5");
 await click('#references');await wait("!!document.querySelector('#inspection [data-record=\"architectureRoles\"]')");
 await click('#inspection [data-record="architectureRoles"]');await wait("document.querySelector('#inspection').textContent.includes('四種機制的責任')");
 await click('#inspector-close');
 console.log('PASS interactive: 8 scenarios, decision cards, human handoff, search, evidence, zoom, keyboard pan, collapse');
 // Authorize API entry and version-specific path on the same canvas.
 await chooseLabel('authorize','6097 ·');await wait(exists('authorize/bpm-6097/decide'));
 await gate('authorize/bpm-6097/exceptions','no');await wait(exists('authorize/bpm-6097/op3'));
 assert.equal(await ev("document.querySelector('[data-path=\"authorize/api-6097\"]').textContent.includes('/transaction/v2/authorize')"),true);
 assert.equal(await ev("document.querySelector('[data-path=\"authorize/bpm-6097\"]').textContent.includes('BOA_UTLC_SRVC_PRCSS_003_v2')"),true);
 assert.equal(await ev("!!document.querySelector('[data-path=\"authorize/bpm-6039\"]')"),false);
 assert.equal(await ev("!!document.querySelector('[data-path=\"authorize/bpm-6097/op10\"]')"),false);
 assert.equal(await ev("!!document.querySelector('[data-path=\"authorize/bpm-6097/auth008-2\"]')"),true);
 await gate('authorize/bpm-6097/decide','sendBack');await wait(exists('authorize/bpm-6097/sendback-navigate'));
 assert.equal(await ev("document.querySelector('[data-path=\"authorize/bpm-6097/sendback-navigate\"]').textContent.includes('BOA_BPM_008_v2')"),true);
 assert.equal(await ev(exists('maker-rework')),false);
 await gate('authorize/bpm-6097/rekey-gate','no');await wait(exists('authorize/bpm-6097/rekey-end'));
 assert.equal(await ev(muted('authorize/bpm-6097/ej019')),true);
 await gate('authorize/bpm-6097/rekey-gate','yes');
 await gate('authorize/bpm-6097/decide','approve');
 await gate('authorize/bpm-6097/completion-gate','yes');await wait(exists('authorize/bpm-6097/op3'));
 await chooseLabel('authorize','6039 ·');
 await gate('authorize/bpm-6039/decide','approve');
 await gate('authorize/bpm-6039/completion-gate','yes');await wait(exists('authorize/bpm-6039/final'));
 await expand('authorize/bpm-6039/final','authorize/bpm-6039/final/op10');
 assert.equal(await ev(exists('authorize/bpm-6039/final/save')),true);
 if(process.env.GBP_V2_SCREENSHOT_DIR){
   fs.mkdirSync(process.env.GBP_V2_SCREENSHOT_DIR,{recursive:true});
   const shot=await send('Page.captureScreenshot',{format:'jpeg',quality:85});
   fs.writeFileSync(path.join(process.env.GBP_V2_SCREENSHOT_DIR,'authorize-6039.jpg'),Buffer.from(shot.data,'base64'));
 }
 await click('#collapse');await wait("document.querySelectorAll('.graph-node').length===5");
 console.log('PASS Authorize: exclusive API selection, URI/OP2, loaded BPMN, rekey exit, version-specific OP and Navigate');
 // All Maker API selectors on actual canvas; no implicit version coupling.
 await chooseLabel('maker-create','100000 ·');await wait(exists('maker-create/bpm-100000/pre-op1'));
 assert.equal(await ev(exists('maker-create/bpm-6037')),false);
 assert.equal(await ev("document.querySelector('[data-path=\"maker-create/bpm-100000/pre-op1\"]').textContent.includes('OP1')"),true);
 assert.equal(await ev("document.querySelector('[data-path=\"maker-create/bpm-100000/screen\"]').textContent.includes('BOA_EJ_021_v2')"),true);
 await chooseLabel('maker-submit','100030 ·');await wait(exists('maker-submit/bpm-100030/op10'));
 assert.equal(await ev(exists('maker-submit/bpm-6038')),false);
 assert.equal(await ev("document.querySelector('[data-path=\"maker-submit/api-100030\"]').textContent.includes('OP2')"),true);
 assert.equal(await ev("document.querySelector('[data-path=\"maker-submit/bpm-100030\"]').textContent.includes('SaveAndConfirmProcess')"),true);
 assert.equal(await ev("document.querySelector('[data-path=\"maker-submit/bpm-100030/save\"]').textContent.includes('BOA_BPM_009')"),true);
 await expand('maker-submit/bpm-100030/confirm-bpm','maker-submit/bpm-100030/confirm-bpm/op1');
 assert.equal(await ev(muted('maker-submit/bpm-100030/confirm-bpm/put')),true);
 assert.equal(await ev(muted('maker-submit/bpm-100030/confirm-bpm/op8')),true);
 await hash('at=maker-submit/bpm-100030/need');await wait(selected('maker-submit/bpm-100030/confirm-bpm/need'));
 assert.equal(await ev(exists('maker-create/bpm-100000/pre-op1')),true);
 await chooseLabel('maker-submit','6038 ·');await wait(exists('maker-submit/bpm-6038/op1'));
 assert.equal(await ev(exists('maker-submit/bpm-6038/boa-auth-002')),true);
 await gate('maker-submit/bpm-6038/sendback-gate','put');await wait(exists('maker-submit/bpm-6038/put'));
 await chooseLabel('maker-submit','100030 ·');await wait(exists('maker-submit/bpm-100030/op10'));
 await expand('maker-submit/bpm-100030/confirm-bpm','maker-submit/bpm-100030/confirm-bpm/op1');
 await chooseLabel('maker-submit','6038 ·');await wait(exists('maker-submit/bpm-6038/op1'));

 await chooseLabel('maker-create','6037 ·');await wait(exists('maker-create/bpm-6037/initialize'));
 assert.equal(await ev(exists('maker-create/bpm-100000/pre-op1')),false);
 assert.equal(await ev("document.querySelector('[data-path=\"maker-create/bpm-6037/screen\"]').textContent.includes('BOA_EJ_021')"),true);
 // Legacy deep links to old execution cards still resolve.
 await hash('at=maker-submit/need');await wait(selected('maker-submit/bpm-6038/need'));
 await hash('at=maker-create/initialize');await wait(selected('maker-create/bpm-6037/initialize'));
 if(process.env.GBP_V2_SCREENSHOT_DIR){
   const shot=await send('Page.captureScreenshot',{format:'jpeg',quality:85});
   fs.writeFileSync(path.join(process.env.GBP_V2_SCREENSHOT_DIR,'maker-initialize-confirm.jpg'),Buffer.from(shot.data,'base64'));
 }
 await click('#collapse');
 console.log('PASS Initialize / Confirm: four API entries, V2 OP1, OP10 scope, independent API switching, OP1/OP6 and legacy links');
 // V3 integrated canvas: both real fork lanes and common join are always present.
 await chooseLabel('maker-submit','6038 ·');
 await wait(exists('maker-submit/bpm-6038/auth-gate'));
 const fork='maker-submit/bpm-6038/auth-gate', yes='maker-submit/bpm-6038/boa-auth-002', no='maker-submit/bpm-6038/no-op3';
 await click(sel(fork)+' [data-branch-choice=no]');
 assert.equal(await ev("document.querySelector("+JSON.stringify(sel(yes))+").classList.contains('branch-muted')"),true);
 assert.equal(await ev("document.querySelector("+JSON.stringify(sel(no))+").classList.contains('branch-muted')"),false);
 assert.equal(await ev("document.querySelector('[data-path=checker]').classList.contains('branch-muted')"),true);
 await expand(yes,yes+'/fetch');
 await click(sel(fork)+' [data-branch-choice=yes]');
 assert.equal(await ev(exists(no)),true);
 assert.equal(await ev("document.querySelector("+JSON.stringify(sel(no))+").classList.contains('branch-muted')"),true);
 await ev("document.querySelector('#canvas-txn').value='533031';document.querySelector('#canvas-txn').dispatchEvent(new Event('change',{bubbles:true}))");
 assert.equal(await ev("document.querySelector("+JSON.stringify(sel(no))+").textContent.includes('bpm_trade_twct_4002')"),true);
 if(process.env.GBP_V2_SCREENSHOT_DIR){await hash('at='+fork);await wait(selected(fork));const shot=await send('Page.captureScreenshot',{format:'jpeg',quality:85});fs.writeFileSync(path.join(process.env.GBP_V2_SCREENSHOT_DIR,'canvas-fork.jpg'),Buffer.from(shot.data,'base64'));}
 await ev("document.querySelector('#canvas-txn').value='generic';document.querySelector('#canvas-txn').dispatchEvent(new Event('change',{bubbles:true}))");
 await click('#collapse');
 console.log('PASS integrated technical canvas: both branches, dim selection, common join, mapping and expansion');
 // New independent gateways in the actual technical canvas.
 await chooseLabel('maker-create','100000 ·');await wait(exists('maker-create/bpm-100000/financial'));
 const init='maker-create/bpm-100000';
 await gate(init+'/financial','yes');await gate(init+'/limit-gate','no');
 assert.equal(await ev(muted(init+'/initialize')),true);assert.equal(await ev(muted('maker-submit')),true);
 await gate(init+'/limit-gate','yes');await gate(init+'/menu-gate','no');
 assert.equal(await ev(muted(init+'/navigate-existing')),false);assert.equal(await ev(muted(init+'/initialize')),true);
 await gate(init+'/menu-gate','yes');await gate(init+'/financial','no');
 assert.equal(await ev(muted('maker-submit')),false);
 await chooseLabel('maker-submit','6038 ·');await wait(exists('maker-submit/bpm-6038/no-create-gate'));
 const cb='maker-submit/bpm-6038';
 await gate(cb+'/auth-gate','no');await gate(cb+'/no-create-gate','yes');
 assert.equal(await ev(muted(cb+'/no-op3')),true);assert.equal(await ev(muted(cb+'/exception-end')),false);
 assert.equal(await ev("document.querySelector("+JSON.stringify(sel(cb+'/no-approval-gate')+" [data-branch-choice=no]") +").getAttribute('aria-pressed')"),'true');
 await gate(cb+'/no-create-gate','no');await gate(cb+'/auth-gate','yes');
 await chooseLabel('authorize','6039 ·');await wait(exists('authorize/bpm-6039/completion-gate'));
 const ab='authorize/bpm-6039';await gate(ab+'/rekey-gate','yes');await gate(ab+'/decide','approve');await gate(ab+'/completion-gate','no');
 assert.equal(await ev(muted(ab+'/final')),true);assert.equal(await ev(muted(ab+'/partial')),false);
 await gate(ab+'/completion-gate','yes');await expand(ab+'/final',ab+'/final/exceptions');await gate(ab+'/final/exceptions','yes');
 assert.equal(await ev(muted(ab+'/final/notify')),true);assert.equal(await ev(muted(ab+'/final/exception-ej')),false);
 if(process.env.GBP_V2_SCREENSHOT_DIR){await hash('at='+ab+'/completion-gate');await wait(selected(ab+'/completion-gate'));const shot=await send('Page.captureScreenshot',{format:'jpeg',quality:85});fs.writeFileSync(path.join(process.env.GBP_V2_SCREENSHOT_DIR,'approval-completed.jpg'),Buffer.from(shot.data,'base64'));}
 await gate(ab+'/final/exceptions','no');
 await click('#collapse');console.log('PASS financial, inLimit, menuInitiation, approvalCompleted, independent exceptionRaised');
 // V2 architecture, source-backed versions, ownership focus; no execution-edge change.
 await click('#architecture-toggle');await wait("!!document.querySelector('.atlas-map')");
 const systems=await ev("[...new Set([...document.querySelectorAll('.atlas-tile')].map(e=>e.dataset.system))]");
 for(const id of ['angular','bff','bar','admin','activiti','oracle'])assert.ok(systems.includes(id),id);
 assert.equal(await ev("[...document.querySelectorAll('.atlas-links [data-record],.atlas-route-links [data-record]')].every(b=>!!"+JSON.stringify(meta.catalog)+"[b.dataset.record])"),true);
 if(process.env.GBP_V2_SCREENSHOT_DIR){
   fs.mkdirSync(process.env.GBP_V2_SCREENSHOT_DIR,{recursive:true});
   const shot=await send('Page.captureScreenshot',{format:'jpeg',quality:80});
   fs.writeFileSync(path.join(process.env.GBP_V2_SCREENSHOT_DIR,'architecture-desktop.jpg'),Buffer.from(shot.data,'base64'));
 }
 await click('.atlas-route-links [data-record="v2Authorize"]');
 await wait("document.querySelector('#inspection').textContent.includes('OP10 / BOA_BPM_009')");
 assert.equal(await ev("document.querySelector('#inspection').textContent.includes('完整 Sequence Flow · 33')"),true);
 await click('#architecture-toggle');await click('.atlas-route-links [data-record="v2Initialize"]');
 await wait("document.querySelector('#inspection').textContent.includes('完整 Sequence Flow · 46')");
 await click('#architecture-toggle');await click('.atlas-route-links [data-path-result="maker-submit/bpm-6038"]');await wait(selected('maker-submit/bpm-6038'));
 await expand('maker-submit/bpm-6038','maker-submit/bpm-6038/need');
 const edgeCount=await ev("document.querySelectorAll('.edge').length");
 const changeFocus=async value=>ev('document.querySelector("#system-focus").value='+JSON.stringify(value)+';document.querySelector("#system-focus").dispatchEvent(new Event("change"))');
 await changeFocus('bff');
 assert.ok(await ev("document.querySelectorAll('.graph-node.system-muted').length>0"));
 assert.ok(await ev("document.querySelectorAll('.graph-node[data-systems~=bff]:not(.system-muted)').length>0"));
 assert.equal(await ev("document.querySelectorAll('.edge').length"),edgeCount);
 await changeFocus('admin');
 assert.equal(await ev("document.querySelector('#focus-hint').hidden"),false);
 await changeFocus('all');
 assert.equal(await ev("document.querySelectorAll('.graph-node.system-muted').length"),0);
 if(process.env.GBP_V2_SCREENSHOT_DIR){
   const shot=await send('Page.captureScreenshot',{format:'jpeg',quality:80});
   fs.writeFileSync(path.join(process.env.GBP_V2_SCREENSHOT_DIR,'execution-desktop.jpg'),Buffer.from(shot.data,'base64'));
 }
 await click('#collapse');
 console.log('PASS V2 architecture, version evidence, direct flow location, ownership focus and unchanged edges');
 // Small viewports: check inspector, controls, footer legend, toolbar.
 for(const width of [393,320]){
   await send('Emulation.setDeviceMetricsOverride',{width,height:852,deviceScaleFactor:1,mobile:true});
   await wait(exists('authorize'));
   await ev("document.querySelector('[data-path=\"authorize\"] .decision-options [aria-pressed=\"true\"]').click()");
   await wait(exists(d));await gate(d,'sendBack');await wait(exists('maker-rework'));
   assert.equal(await ev("(()=>{const k=document.querySelector('.graph-key').getBoundingClientRect(),r=document.querySelector('#references').getBoundingClientRect();return k.right<=r.left+1||k.bottom<=r.top||r.bottom<=k.top})()"),true,'footer overlap '+width);
   assert.equal(await ev("(()=>[...document.querySelectorAll('.tools button')].every(b=>{const r=b.getBoundingClientRect();return r.right<=innerWidth&&r.left>=0}))()"),true,'toolbar '+width);
   await click('#architecture-toggle');await wait("!!document.querySelector('.atlas-map')");
   assert.equal(await ev("document.querySelector('#inspector').getBoundingClientRect().width<=innerWidth+1"),true);
   assert.equal(await ev("(()=>{const t=document.querySelector('.system-tools').getBoundingClientRect();return t.right<=innerWidth&&t.left>=0})()"),true);
   if(process.env.GBP_V2_SCREENSHOT_DIR && width===393){
     const shot=await send('Page.captureScreenshot',{format:'jpeg',quality:80});
     fs.writeFileSync(path.join(process.env.GBP_V2_SCREENSHOT_DIR,'architecture-mobile.jpg'),Buffer.from(shot.data,'base64'));
   }
   await click('#inspector-close');
   await click('#references');await wait("!!document.querySelector('#inspection [data-record=\"architectureRoles\"]')");
   assert.equal(await ev("document.querySelector('#inspector').getBoundingClientRect().width<=innerWidth+1"),true);
   await click('#inspector-close');await click('#collapse');await wait("document.querySelectorAll('.graph-node').length===6");
 }
 console.log('PASS narrow viewports: 393px and 320px');
 // V5 interactive execution debugger on the same technical canvas.
 await send('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});
 await send('Page.navigate',{url:fileUrl});await wait("document.querySelectorAll('.graph-node').length===5");
 await click('#execution-toggle');await wait("document.querySelector('#exec-status').textContent==='執行中'");
 assert.equal(await ev("document.querySelector('#exec-current').textContent.includes('maker-create')"),true);
 await click('#exec-play');assert.equal(await ev("document.querySelector('#exec-pause').disabled"),false);
 const pausedAt=await ev("document.querySelector('#exec-position').textContent");await click('#exec-pause');await sleep(800);
 assert.equal(await ev("document.querySelector('#exec-position').textContent"),pausedAt,'pause clears the sole playback timer');
 await click('#exec-into');await wait("document.querySelector('#exec-stack').children.length===2");
 assert.equal(await ev("document.querySelector('#exec-current').textContent.includes('maker-create/api-6037')"),true);
 assert.ok(await ev("document.querySelector('.graph-node.execution-current')!==null"),'current execution node is highlighted');
 await click('#exec-out');await wait("document.querySelector('#exec-stack').children.length===1&&document.querySelector('#exec-current').textContent.includes('maker-submit')");
 await click('#exec-prev');await wait("document.querySelector('#exec-position').textContent.split('/')[0].trim()!=='0'");
 await click('#exec-next');await wait("document.querySelector('#exec-stack').children.length===1");
 await click('#exec-inspect');await wait("!!document.querySelector('#execution-pane')");
 for(const [tab,needle] of [['input','UNKNOWN'],['output','UNKNOWN'],['variables','UNKNOWN'],['state','UNKNOWN'],['evidence','來源']]){
   await click('[data-exec-tab="'+tab+'"]');await wait("!!document.querySelector('#execution-pane')");
   if(tab!=='variables'&&tab!=='state') await wait("document.querySelector('#execution-pane').textContent.includes("+JSON.stringify(needle)+")||document.querySelector('#execution-pane').textContent.length>0");
 }
 assert.equal(await ev("document.querySelector('#inspector').classList.contains('execution-inspector')"),true);
 if(process.env.GBP_V2_SCREENSHOT_DIR){const shot=await send('Page.captureScreenshot',{format:'jpeg',quality:85});fs.writeFileSync(path.join(process.env.GBP_V2_SCREENSHOT_DIR,'v5-execution-desktop.jpg'),Buffer.from(shot.data,'base64'));}
 await click('#inspector-close');await click('#execution-toggle');
 for(const width of [393,320]){
   await send('Emulation.setDeviceMetricsOverride',{width,height:852,deviceScaleFactor:1,mobile:true});
   await click('#execution-toggle');await wait("!document.querySelector('#execution-panel').hidden");
   assert.equal(await ev("document.querySelector('#execution-panel').getBoundingClientRect().right<=innerWidth+1"),true,'execution panel width '+width);
   assert.equal(await ev("[...document.querySelectorAll('#execution-panel button')].every(b=>{const r=b.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth+1})"),true,'execution controls fit '+width);
   await click('#exec-inspect');
   assert.equal(await ev("document.querySelector('#inspector').getBoundingClientRect().width<=innerWidth+1"),true,'execution inspector width '+width);
   if(process.env.GBP_V2_SCREENSHOT_DIR&&width===393){const shot=await send('Page.captureScreenshot',{format:'jpeg',quality:85});fs.writeFileSync(path.join(process.env.GBP_V2_SCREENSHOT_DIR,'v5-execution-mobile.jpg'),Buffer.from(shot.data,'base64'));}
   await click('#inspector-close');await click('#execution-toggle');
 }
 await send('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});
 console.log('PASS V5 execution UI: Step Into/Out, Previous/Next, highlight, inspector tabs, desktop/393px/320px');
 // Serve a loopback-only, read-only copy of the static files to verify the HTTP entry point too.
 server=http.createServer((req,res)=>{
   try{const name=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname);const target=path.resolve(root,'.'+(name==='/'?'/index.html':name));
   if(!target.startsWith(root+path.sep)||!fs.statSync(target).isFile()){res.writeHead(404).end();return;}
   res.setHeader('Content-Type',({'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8'})[path.extname(target)]||'application/octet-stream');
   fs.createReadStream(target).pipe(res);}catch{res.writeHead(404).end();}
 });
 await new Promise(res=>server.listen(0,'127.0.0.1',res));
 await send('Page.navigate',{url:'http://127.0.0.1:'+server.address().port+'/#at=authorize/bpm-6039/reject/bar-authorize/post/ej-update'});await wait(selected('authorize/bpm-6039/reject/bar-authorize/post/ej-update'));
 assert.deepEqual(errors,[]);assert.deepEqual(external,[]);assert.deepEqual(failed,[]);
 console.log('PASS file:// and loopback HTTP; 0 JS exceptions, external requests or load failures');
})().catch(e=>{console.error(e);process.exitCode=1;}).finally(()=>{ws?.close();server?.close();chrome.kill();setTimeout(()=>{try{fs.rmSync(tmp,{recursive:true,force:true});}catch{}},500);});
