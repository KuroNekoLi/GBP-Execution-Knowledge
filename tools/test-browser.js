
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
 const selected=p=>'!!document.querySelector('+JSON.stringify(sel(p)+'.selected')+')';
 const expand=async(p,child)=>{await click(sel(p)+' .node-action');await wait(exists(child));};
 const choose=async(p,id)=>click(sel(p)+' [data-scenario="'+id+'"]');
 const hash=async h=>{await ev('location.hash='+JSON.stringify(h));};
 const search=async q=>{await click('#search-toggle');await ev('document.querySelector("#search").value='+JSON.stringify(q)+';document.querySelector("#search").dispatchEvent(new Event("input"))');};
 const fileUrl=pathToFileURL(path.join(root,'index.html')).href;
 await send('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});
 await send('Page.navigate',{url:fileUrl});await wait("document.querySelectorAll('.graph-node').length===5");
 const meta=await ev("(async()=>({config:await Data.load('graph-root'),catalog:await Data.load('catalog'),fi:await Data.load('flow-index')}))()");
 // Exhaustive layout and research-render checks using the actual browser renderer.
 const audit=await ev(`(async()=>{
   const config=await Data.load('graph-root'),index=await Data.load('catalog'),fi=await Data.load('flow-index'),notation=await Data.load('notation');
   const flows=new Map(await Promise.all(Object.keys(fi.flows).map(async id=>[id,await Data.load('flows/'+id)])));
   const results=[];let records=0,examples=0;const titles=new Set();
   const holder=document.createElement('div');holder.style.cssText='position:absolute;left:-50000px;top:0;width:400px';
   const svg=document.createElementNS('http://www.w3.org/2000/svg','svg'),list=document.createElement('div'),panel=document.createElement('div');
   holder.append(svg,list,panel);document.body.append(holder);
   for(const scenario of config.scenarios)for(const marked of [true,false]){
     const opened=new Set(fi.steps.filter(s=>s.scenarios.includes(scenario.id)).map(s=>s.path.join('/')));
     const g=GraphLayout.compute(config.root,opened,flows,index,marked,config.review,scenario.values);
     View.draw(g,index,svg,list,null,new Map(),notation,marked,key=>{
       const values=[...new Set(config.scenarios.filter(s=>key==='authorizerAction'||s.values.authorizerAction===scenario.values.authorizerAction).map(s=>s.values[key]).filter(v=>v&&v!=='n/a'))];
       const labels={approve:'Approve',sendBack:'Send Back',reject:'Reject',yes:'yes · 已滿足',no:'no · 未滿足',unknown:'待查'};
       return values.map(v=>({id:v,label:labels[v]||v,active:v===scenario.values[key]}));
     });
     for(const n of g.nodes){
       const a=n.element.getBoundingClientRect(),b=n.element.querySelector('.card-content').getBoundingClientRect();
       if(b.top<a.top-1||b.bottom>a.bottom+1||b.left<a.left-1||b.right>a.right+1)throw Error('card content outside '+n.path);
       const controls=n.element.querySelector('.decision-options');if(controls){const c=controls.getBoundingClientRect();if(c.bottom>a.bottom+1||c.left<a.left||c.right>a.right||[...controls.children].some(b=>b.scrollWidth>b.clientWidth+1))throw Error('controls clipped '+n.path);}
     }
     for(let i=0;i<g.nodes.length;i++)for(let j=i+1;j<g.nodes.length;j++){const a=g.nodes[i],b=g.nodes[j];if(a.x<b.x+b.width&&b.x<a.x+a.width&&a.y<b.y+b.height&&b.y<a.y+a.height)throw Error('overlap '+a.path+' '+b.path);}
     for(const el of svg.querySelectorAll('.edge')){const len=el.getTotalLength();for(let pos=0;pos<=len;pos+=4){const pt=el.getPointAtLength(pos);const hit=g.nodes.find(n=>n.path!==el.dataset.from&&n.path!==el.dataset.to&&pt.x>n.x+1&&pt.x<n.x+n.width-1&&pt.y>n.y+1&&pt.y<n.y+n.height-1);if(hit)throw Error('edge crosses card '+hit.path);}}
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
 await hash('at=checker/approve/completion');await wait(selected('authorize/completion'));
 await hash('at=not-a-real-path');await wait("document.querySelector('#graph-status').classList.contains('error')");
 await hash('at=authorize/decide');await wait(selected('authorize/decide'));
 assert.equal(await ev("document.querySelector('#graph-status').hidden"),true);
 await click('#collapse');await wait("document.querySelectorAll('.graph-node').length===5");
 // Collapse retains the selected teaching scenario; reset to approve via its card.
 await expand('authorize','authorize/decide');const d='authorize/decide';
 await choose(d,'approve-yes');await wait(exists('authorize/completion'));await expand('authorize/completion','authorize/completion/result');
 const r='authorize/completion/result';
 await choose(r,'approve-no');await wait(exists('authorize/partial'));await choose(r,'approve-unknown');await wait("!"+exists('authorize/partial'));
 await choose(r,'approve-yes');await expand('authorize/final','authorize/final/exceptions');const ex='authorize/final/exceptions';
 await choose(ex,'approve-exception');await wait(exists('authorize/final/exception-ej'));
 await choose(ex,'approve-exception-unknown');await wait("!"+exists('authorize/final/exception-ej'));
 await choose(ex,'approve-yes');await wait(exists('authorize/final/notify'));
 await choose(d,'sendback');await expand('authorize/sendback','authorize/sendback/navigate');await expand('authorize/sendback/navigate','authorize/sendback/navigate/destination');
 const dest='authorize/sendback/navigate/destination';
 await choose(dest,'sendback-initiate');await wait(exists('authorize/sendback/navigate/initiate'));
 await choose(dest,'sendback');await wait(exists('authorize/sendback/navigate/capture'));
 await expand('maker-rework','maker-rework/resubmit');await click(sel('maker-rework/resubmit')+' [data-revisit]');await wait(selected('maker-submit'));
 await choose(d,'reject');await wait(exists('authorize/reject'));assert.equal(await ev("document.querySelectorAll('.edge.handoff').length"),0);
 await search('BOA_AUTH_009');await wait("!!document.querySelector('[data-path-result=\"authorize/final/exception-auth\"]')");
 await click('[data-path-result="authorize/final/exception-auth"]');await wait(selected('authorize/final/exception-auth'));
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
 // Small viewports: check inspector, controls, footer legend, toolbar.
 for(const width of [393,320]){
   await send('Emulation.setDeviceMetricsOverride',{width,height:852,deviceScaleFactor:1,mobile:true});
   await hash('at=authorize/decide');await wait(selected(d));await choose(d,'sendback');await wait(exists('maker-rework'));
   assert.equal(await ev("(()=>{const k=document.querySelector('.graph-key').getBoundingClientRect(),r=document.querySelector('#references').getBoundingClientRect();return k.right<=r.left+1||k.bottom<=r.top||r.bottom<=k.top})()"),true,'footer overlap '+width);
   assert.equal(await ev("(()=>[...document.querySelectorAll('.tools button')].every(b=>{const r=b.getBoundingClientRect();return r.right<=innerWidth&&r.left>=0}))()"),true,'toolbar '+width);
   await click('#references');await wait("!!document.querySelector('#inspection [data-record=\"architectureRoles\"]')");
   assert.equal(await ev("document.querySelector('#inspector').getBoundingClientRect().width<=innerWidth+1"),true);
   await click('#inspector-close');await click('#collapse');await wait("document.querySelectorAll('.graph-node').length===6");
 }
 console.log('PASS narrow viewports: 393px and 320px');
 // Serve a loopback-only, read-only copy of the static files to verify the HTTP entry point too.
 server=http.createServer((req,res)=>{
   try{const name=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname);const target=path.resolve(root,'.'+(name==='/'?'/index.html':name));
   if(!target.startsWith(root+path.sep)||!fs.statSync(target).isFile()){res.writeHead(404).end();return;}
   res.setHeader('Content-Type',({'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8'})[path.extname(target)]||'application/octet-stream');
   fs.createReadStream(target).pipe(res);}catch{res.writeHead(404).end();}
 });
 await new Promise(res=>server.listen(0,'127.0.0.1',res));
 await send('Page.navigate',{url:'http://127.0.0.1:'+server.address().port+'/#at=authorize/reject/bar-authorize/post/ej-update'});await wait(selected('authorize/reject/bar-authorize/post/ej-update'));
 assert.deepEqual(errors,[]);assert.deepEqual(external,[]);assert.deepEqual(failed,[]);
 console.log('PASS file:// and loopback HTTP; 0 JS exceptions, external requests or load failures');
})().catch(e=>{console.error(e);process.exitCode=1;}).finally(()=>{ws?.close();server?.close();chrome.kill();setTimeout(()=>{try{fs.rmSync(tmp,{recursive:true,force:true});}catch{}},500);});
