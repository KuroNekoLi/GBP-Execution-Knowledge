'use strict';
const Layered = (() => {
 const e=x=>View.esc(String(x??''));
 const stages=[
 ['initialize','建立交易','Initialize','initializeApi','maker-create',[['6037','/transaction/initialize','BOA_UTLC_SRVC_PRCSS_001','v148'],['100000','/transaction/v2/initialize','BOA_UTLC_SRVC_PRCSS_001_V2','v136']]],
 ['confirm','交易送審','Confirm','confirmApi','maker-submit',[['6038','/transaction/confirm','BOA_UTLC_SRVC_PRCSS_002','v186'],['100030','/orch_api/transaction/save-confirm','SaveAndConfirmProcess','v108']]],
 ['authorize','Checker 核決','Authorize','authorizeApi','authorize',[['6039','/transaction/authorize','BOA_UTLC_SRVC_PRCSS_003','v187'],['6097','/transaction/v2/authorize','BOA_UTLC_SRVC_PRCSS_003_v2','v2']]]];
 let stage='initialize',txn='generic',requirement='yes',host,actions,rows=[],fi,lastContext='';
 const link=(name,id)=>'<button type="button" data-record="'+e(id)+'">'+e(name)+'</button>';
 const path=(id,name='技術畫布')=>'<button type="button" data-path-result="'+e(id)+'">'+e(name)+'</button>';
 const arrow=()=>'<div class="lx-arrow" aria-hidden="true">↓</div>';
 function mapping(uri,op){
  const list=rows.filter(r=>r[2]===uri&&r[4]===String(op));
  const r=list.find(r=>r[3]===txn)||list.find(r=>r[3]==='-1');
  const service=r&&r[6]!=='—';
  return '<div class="lx-map'+(!r&&txn!=='generic'?' lx-missing':'')+'"><small>'+e(uri)+' / OP'+op+' · '+(r?'TXN '+e(r[3]):txn==='generic'?'TXN_CODE':e(txn))+'</small><strong>'+e(r?(service?r[6]:r[5]):txn==='generic'&&!(uri==='6039'&&op===10)?'依交易碼分派':'查詢範圍無對應 Mapping')+'</strong><span>'+e(r?(service?'Business Service':'BPM Process')+' · Channel 5 / Entity 1':txn==='generic'&&!(uri==='6039'&&op===10)?'選擇交易查看配置':'缺配置的 fallback 未驗')+'</span></div>';
 }
 function card(sys,title,tech,desc,{ops=[],uri='',paths=[],record='',note=''}={}){
  const details=paths.map(p=>{const x=fi.steps.find(s=>s.path.join('/')===p);return x?'<div class="lx-detail-row"><div><small>'+e(x.title)+'</small><code>'+e(x.tech)+'</code></div>'+path(p,'定位')+'</div>':''}).join('');
  return '<details class="lx-card" data-system="'+sys+'"><summary><div class="lx-card-main"><small class="lx-owner">'+({bff:'BFF · 服務編排',bar:'BAR · 業務執行',activiti:'Activiti · 流程引擎',shared:'共享授權規則'}[sys])+'</small><h3>'+e(title)+'</h3><code>'+e(tech)+'</code><p>'+e(desc)+'</p>'+ops.map(op=>mapping(uri,op)).join('')+'</div><span class="lx-chevron" aria-label="展開細節">⌄</span></summary><div class="lx-detail">'+(note?'<p>'+e(note)+'</p>':'')+details+'<div class="lx-links">'+(record?link('研究證據',record):'')+(paths.length?path(paths[0]):'')+'</div></div></details>';
 }
 const results=items=>'<section class="lx-results"><h2>選定分支的預期結果</h2><div class="lx-result-grid">'+items.map(([name,tech,desc,sys,id])=>'<article data-system="'+sys+'"><strong>'+e(name)+'</strong><code>'+e(tech)+'</code><p>'+e(desc)+'</p>'+link('查閱依據',id)+'</article>').join('')+'</div></section>';
 const seq=items=>items.map((x,i)=>(i?arrow():'')+x).join('');
 function choice(key){return actions.choices(key).map(c=>'<button type="button" data-lx-scenario="'+e(c.id)+'" aria-pressed="'+c.active+'">'+e(c.label)+'</button>').join('')}
 function group(label,axis){return '<div class="lx-control"><label>'+e(label)+'</label><div class="lx-pills">'+choice(axis)+'</div></div>'}
 function body(v){
  const st=stages.find(x=>x[0]===stage),uri=v[st[3]],api=st[5].find(x=>x[0]===uri),base=st[4]+'/bpm-'+uri,save=uri==='100030',v2=uri==='100000'||uri==='6097',inner=save?base+'/confirm-bpm':base;
  const p=(...ids)=>ids.map(x=>inner+'/'+x);
  const c=(sys,t,tech,d,opts={})=>card(sys,t,tech,d,{uri,...opts});
  let list=[c('bff','API 入口','POST '+api[1],'URI_ID = '+uri+' · 入口 OP2',{ops:[2],paths:[st[4]+'/api-'+uri,st[4]+'/mapping-'+uri],record:'v2BffRouting'})],out=[],scope='',after='',branch='';
  if(stage==='initialize'){
   scope='新交易：financial=no、menuInitiation=yes、confirmRequired=yes'+(v2?'、sendIntiated=no':'')+'。';
   list.push(c('bff','初始化交易編排',api[2]+' · '+api[3],v2?'前置處理 → OP1 → BOA_BPM_007':'前置處理 → BOA_BPM_007',{ops:v2?[1]:[],paths:p('prepare','type','financial','need','menu','menu-gate',...(v2?['send-init','send-init-gate','pre-op1']:[])),record:v2?'v2Initialize':'initializeV1Full'}));
   list.push(c('bar','建立交易流程','BOA_BPM_007 → BAR Action 6097','/bpm/process/initialize · process_bar_016',{paths:p('initialize'),record:'initBar',note:'Common Stack 4 / FlowPull；此 6097 是 BAR Action，不是 BFF URI。'}));
   list.push(c('activiti','啟動 User BPM','WFMSRV0021 · initiateWorkflow','建立流程實例與第一個 User Task',{record:'v2Activiti',note:'EJ 由整體初始化流程建立或更新，不是 WFMSRV0021 單獨寫入。'}));
   after='返回 BFF：'+(v2?'BOA_EJ_021_v2':'BOA_EJ_021')+' → confirmRequired=yes → BFF End；接續 Maker 人工作業。';
   out=[['EJ','HBC_TXN_DTL','交易資料建立或更新','oracle','v2Oracle'],['Instance','BOA_ACT_RU_EXECUTION','建立流程實例','activiti','v2Activiti'],['Task','BOA_ACT_RU_TASK','初始工作依 BPMN 決定','activiti','v2Activiti']];
  }else if(stage==='confirm'){
   scope=save?'外層已核對；內層為條件式示例。100030 無 OP6／OP8 Mapping，不代表 BPMN 無這些節點。':'業務規則評估成功的靜態示例；非個案 Trace。';
   if(save)list.push(c('bff','先保存，再呼叫 Confirm','SaveAndConfirmProcess · v108','BOA_BPM_009 → BAR Action 6101 / process_bar_020 → boa_txn_confirm（OP10）',{ops:[10],paths:[base+'/save',base+'/op10'],record:'saveConfirmWrapper'}));
   list.push(c('bff','共用 Confirm 編排','BOA_UTLC_SRVC_PRCSS_002 · v186','準備交易模型、讀取 EJ、依條件評估業務規則。',{ops:save?[]:[8],paths:p('prepare','fetch','rules','rules-gate',...(!save?['op8','ej026','biz-gate']:[])),record:'confirmOracleFull'}));
   list.push(c('bar','判斷是否需要核決','BOA_AUTH_001 · Action 6126','process_bar_023 · CB_AU_001 / UMS',{paths:p('need','auth-gate'),record:'v2Engine',note:'BAR 本地共享引擎或 Admin REST，依配置；非必經遠端 Admin。'}));
   const op=!save&&v.confirmRoute==='put'?6:1;
   const yes=seq([c('bff',op===6?'更新退回交易':'交易專屬 Create','BOA_EJ_020 → OP'+op,'sendBackAction='+ (op===6?'yes':'no；且無既有例外'),{ops:[op],paths:p('ej20','sendback-gate',op===6?'put':'op1',...(op===1?['auth003','exception-gate']:[])),record:'v3TransactionMappings'}),c('bar','建立核決工作','BOA_AUTH_002','Action 6122 · process_BAR_011 · AUTHWF2010',{paths:p('boa-auth-002'),record:'bff'}),c('bar','推進 User BPM','BOA_BPM_008','Action 6099 · process_bar_018 · WFMSRV0022',{paths:p('boa-bpm-008'),record:'navigate'})]);
   const no=seq([c('bff','直接執行交易','OP1 → BOA_AUTH_003','Create 後檢查業務例外；exceptionRaised=no 才接續。',{ops:[1],record:'confirmOracleFull'}),c('bff','直接執行核准操作','OP3 → BOA_AUTH_003_1','Approval 後再檢查例外；兩次檢查任一 yes → BOA_EJ_023 → 例外 End。',{ops:[3],record:'confirmOracleFull'}),c('bar','推進 User BPM','BOA_BPM_008','共用 Navigate；不建立核決 Queue。具體下一個 Task 依 User BPM。',{record:'confirmOracleFull'})]);
   const lane=(id,title,desc,content,tail)=>'<section class="lx-lane '+(requirement===id?'lx-active':'lx-dim')+'" data-lx-lane="'+id+'"><button class="lx-lane-select" type="button" data-lx-branch="'+id+'" aria-pressed="'+(requirement===id)+'"><strong>'+id.toUpperCase()+' · '+e(title)+'</strong><span>'+e(desc)+'</span></button><div class="lx-lane-body">'+content+'<div class="lx-tail">'+e(tail)+'</div></div></section>';
   branch='<section class="lx-branch"><div class="lx-gateway"><small>Exclusive Gateway</small><strong>authorizationRequired</strong><span>選擇路徑，另一條仍可閱讀</span></div><div class="lx-fork" aria-hidden="true"></div><div class="lx-lanes">'+lane('yes','需要核決','等待 Checker',yes,'BAR_USR_017 → BOA_USR_018 → BFF End')+lane('no','不需要核決','直接處理交易',no,'BAR_USR_017 → BOA_USR_018 → BFF End')+'</div><p class="lx-branch-note">兩條為 v186 已查證分支的成功摘要；例外出口及 yes 的其他子分支見完整 BPMN。NO 路徑尚未接入原技術畫布的 Maker–Checker 情境，故直接連至 XML 證據，不接 Checker。</p></section>';
   after=save?'內層正常返回 → 外層 SaveAndConfirmProcess End。':'BFF End 不等於 User BPM End。';
   out=requirement==='yes'?[['EJ','HBC_TXN_DTL','送審交易狀態','oracle','v2Oracle'],['Queue','HBC_TXN_AUTH_QUEUE_DTL','建立核決工作','oracle','queueStateLifecycle'],['Task','summary → authorization','成功導航；沿用原 Instance','activiti','v2Activiti']]:[['EJ','HBC_TXN_DTL','依直接處理結果更新','oracle','v2Oracle'],['Queue','不建立核決工作','此分支不經 AUTH002','oracle','confirmOracleFull'],['Task','User BPM Navigate','下一步依 User BPM；不接 Checker','activiti','v2Activiti']];
  }else{
   scope='選定核決條件的靜態摘要，非 runtime trace。';
   list.push(c('bff','解析核決請求',api[2]+' · '+api[3],'讀取 EJ、Rekey、解析 authorizerAction。',{paths:p('prepare','fetch','rekey','rekey-gate',...(v.rekeyValidated==='yes'?['ej019','decide']:[])),record:v2?'v2Authorize':'authBpm6039'}));
   if(v.rekeyValidated==='no'){after='Rekey 未通過 → BFF End；不進核決分支。';out=[['未執行核決','rekeyValidated=no','不推論 EJ／Task 已終止','bff','authRekeyEnd']];}
   else{
    const ap=v.authorizerAction==='approve',sb=v.authorizerAction==='sendBack',done=ap&&v.approvalCompleted==='yes',unknown=ap&&v.approvalCompleted==='unknown';
    if(ap)list.push(c('bar','判斷核決是否完成','BOA_AUTH_010','process_bar_033 · 核決完成預判，非更新 Queue。',{paths:p('completion','completion-gate'),record:'approveCheck',note:v2?'V2 下游 Binding 未逐項重驗。':''}));
    if(unknown){after='approvalCompleted 待查，停止推演。';out=[['待查','approvalCompleted','不推定核決結果','bff','authCompletionGate']];}
    else{
     const op=done?3:sb?5:!ap?4:0,pre=done?'final':sb?'sendback':ap?'partial':'reject';
     if(op)list.push(c('bff',done?'執行交易核准':sb?'執行退回業務操作':'執行拒絕業務操作','OP'+op,'依 URI / TXN_CODE / OP 分派。',{ops:[op],paths:v2?p(done?'op3':pre+'-op'):p(pre+'/op'+op),record:'v3TransactionMappings'}));
     if(done&&!v2)list.push(c('bff','額外操作及保存','OP10 → BOA_BPM_009','v187 保留 OP10；BAR Save Action 6101 / process_bar_020。',{ops:[10],paths:p('final/op10','final/save'),record:'approveOp10',note:'6039 無 OP10 Mapping；缺配置時的行為未驗。'}));
     list.push(c('bar','保存核決決定',done?'BOA_AUTH_008_2':'BOA_AUTH_008_1',v2?'共用 AUTH008；下游 Binding 待逐項核對。':'BAR Authorization · Common Stack 3',{paths:v2?p(done?'auth008-2':pre+'-auth008-1'):p(pre+'/bar-authorize'),record:v2?'v2Authorize':done?'approveBar':sb?'authorizeSendBack':ap?'authorizePartial':'authorizeReject'}));
     if(sb)list.push(c('bar','退回後導航',v2?'BOA_BPM_008_v2':'BOA_BPM_008',v2?'V2 下游 REST／Action／Task 待驗。':'Action 6099 · process_bar_018 · WFMSRV0022',{paths:v2?p('sendback-navigate'):p('sendback/navigate'),record:v2?'authNavigateV2':'sendBackNavigate'}));
     if(done&&v.exceptionRaised==='unknown'){after='AUTH003 後例外條件待查，不推定完成。';out=[['待查','exceptionRaised','不推定最終交易結果','bff','authExceptionGate']];}
     else{after=done?(v.exceptionRaised==='yes'?'AUTH003 → AUTH009 → EJ007 → BFF End（例外分支）。':'AUTH003 → BOA_USR_020 → BFF End。'):'依分支通知 → BFF End。';
     out=[['Queue','HBC_TXN_AUTH_QUEUE_DTL',done?'核准路徑；例外另處理':sb?'退回核決工作':ap?'本次核准，仍可能需後續核決':'拒絕核決工作','oracle','queueStateLifecycle'],['EJ','HBC_TXN_DTL','依核決及例外結果更新','oracle','v2Oracle'],['Task','User BPM',sb?(v2?'V2 實際 Task 結果待驗':'依 Navigate 條件回 Maker'):'Approve／Reject 不保證 User Task 結束','activiti','v2Activiti']];}
    }
   }
  }
  const controls=stage==='confirm'&&uri==='6038'?group('送審情境','confirmRoute'):stage==='authorize'?group('Rekey','rekeyValidated')+(v.rekeyValidated==='yes'?group('核決動作','authorizerAction'):'')+(v.rekeyValidated==='yes'&&v.authorizerAction==='approve'?group('核決完成判斷','approvalCompleted'):'')+(v.rekeyValidated==='yes'&&v.authorizerAction==='approve'&&v.approvalCompleted==='yes'?group('業務例外','exceptionRaised'):''):'';
  return {st,uri,base,scope,controls,content:seq(list)+branch+'<div class="lx-return">'+e(after)+'</div>'+results(out)};
 }
 function render(v){
  if(!host)return;
  const m=body(v),scroll=host.scrollTop,context=stage+'|'+m.uri,opened=context===lastContext?[...host.querySelectorAll('.lx-card')].map(x=>x.open):[];lastContext=context;
  host.innerHTML='<div class="lx-shell"><header class="lx-hero"><div><p class="lx-eyebrow">GBP EXECUTION KNOWLEDGE · V3</p><h1>交易執行探索器</h1><p>從核心業務到完整技術證據。</p></div><button type="button" data-lx-tech>完整技術畫布 →</button></header><nav class="lx-tabs" aria-label="執行階段">'+stages.map((s,i)=>'<button type="button" data-lx-stage="'+s[0]+'" aria-pressed="'+(stage===s[0])+'"><small>0'+(i+1)+' · '+s[2]+'</small><strong>'+s[1]+'</strong></button>').join('')+'</nav><section class="lx-settings"><div class="lx-control"><label for="lx-txn">交易情境</label><select id="lx-txn"><option value="generic">通用 Framework</option><option value="533031">533031 · LC / Trade</option><option value="2009">2009 · Loan</option></select>'+link('Mapping 證據','v3TransactionMappings')+'</div><div class="lx-control"><label>API 入口</label><div class="lx-pills">'+choice(m.st[3])+'</div></div>'+m.controls+'</section><div class="lx-heading"><div><h2>'+e(m.st[1])+' · '+e(m.uri)+'</h2><p>'+e(m.scope)+'</p></div>'+(stage==='confirm'&&requirement==='no'?link('完整 BPMN 證據','confirmOracleFull'):path(m.base,'展開技術流程'))+'</div><div class="lx-flow">'+m.content+'</div><div class="lx-links lx-more">'+(stage==='confirm'&&requirement==='yes'?path('checker','Checker 接手：查找／檢視／認領'):'')+link('四大元件協作','v2Architecture')+link('API 版本索引','v2EntryAtlas')+'</div><footer class="lx-footer">靜態教學視角 · 配置與 Runtime 證據分開 · BFF End ≠ User BPM End</footer></div>';
  host.querySelector('#lx-txn').value=txn;
  [...host.querySelectorAll('.lx-card')].forEach((x,i)=>{if(opened[i])x.open=true});
  host.scrollTop=scroll;
 }
 function init(el,opts,mappingEvidence,flowIndex){host=el;actions=opts;rows=mappingEvidence.examples[0].rows;fi=flowIndex;
  host.addEventListener('click',event=>{
   const b=event.target.closest('button');if(!b)return;
   if(b.dataset.lxStage){stage=b.dataset.lxStage;render(actions.values());host.scrollTop=0;}
   else if(b.dataset.lxBranch){requirement=b.dataset.lxBranch;render(actions.values());host.querySelector('[data-lx-branch="'+requirement+'"]').focus({preventScroll:true});}
   else if(b.dataset.lxScenario){actions.select(b.dataset.lxScenario);render(actions.values());}
   else if(b.hasAttribute('data-lx-tech'))actions.technical();
  });
  host.addEventListener('change',ev=>{if(ev.target.id==='lx-txn'){txn=ev.target.value;render(actions.values());host.querySelector('#lx-txn').focus({preventScroll:true});}});
  render(actions.values());
 }
 return {init,render};
})();
