'use strict';

// System ownership is separate from execution direction and effects.
const ViewSystem = (() => {
  const byLayer = {business:'angular', bff:'bff', bar:'bar', call:'boundary', response:'boundary'};
  function primary(meta) { return meta?.system || byLayer[meta?.layer] || 'unclassified'; }
  function matches(meta) {
    const p = primary(meta);
    return p === 'boundary' ? ['bff','bar'] : [p];
  }
  const record = (id,label) => '<button type="button" data-record="'+id+'">'+View.esc(label)+'</button>';
  const tile = (sys,name,desc,ids) => '<article class="atlas-tile" data-system="'+sys+'"><h3>'+name+'</h3><p>'+desc+'</p><div class="atlas-links">'+ids.map(([id,label])=>record(id,label)).join('')+'</div></article>';
  const locate = (path,label) => '<button type="button" data-path-result="'+path+'">'+View.esc(label)+'</button>';
  const arrow = label => '<div class="atlas-connector"><span aria-hidden="true">↓</span><small>'+label+'</small></div>';
  function architecture() {
    return '<div class="atlas-intro"><p class="atlas-eyebrow">ARCHITECTURE ATLAS · V2</p><h3>從政策到交易，再到持久化流程</h3><p>點選元件查看技術證據。此圖描述系統責任與呼叫關係，非固定執行順序。</p></div>'+
      '<div class="atlas-overview" aria-label="四大元件速覽">'+
      [['bff','BFF','服務編排','v2BffRouting'],['bar','BAR','業務執行','v2BarRouting'],['admin','Admin / UMS','身分及政策','v2Admin'],['activiti','Activiti','流程與 Task','v2Activiti']].map(([sys,name,desc,id])=>'<button type="button" data-system="'+sys+'" data-record="'+id+'"><strong>'+name+'</strong><span>'+desc+'</span></button>').join('')+'</div>'+
      '<div class="atlas-map">'+
      tile('angular','Angular · 操作入口','Maker / Checker 送出交易請求；不自行決定核決規則。',[['makerLifecycle','Maker 操作生命週期'],['checker','Checker 接手']])+
      arrow('HTTP Request / Response')+
      tile('bff','BFF · 服務編排','共用 Service BPM、URI Mapping、依交易碼與 Operation 分派。',[['v2BffRouting','API Routing'],['v2Dispatch','OP1 / OP3 / OP6 / OP8'],['v2TradeCase','533031 案例'],['v2EntryAtlas','URI / BPM 版本索引']])+
      '<div class="atlas-branch"><div><span aria-hidden="true">↙</span>交易專屬 BPM / Service</div><div><span aria-hidden="true">↘</span>BAR REST API</div></div>'+
      '<div class="atlas-pair">'+
      tile('bff','BFF · 動態業務分派','可以在 BFF 執行另一個 BPMN，也可依配置呼叫 Business Service。',[['v2TradeCase','bpm_trade_twct_4001 / 4002']])+
      tile('bar','BAR · 業務處理','Action Mapping → Common Stack / FlowPull → Business Process → Business Service。',[['v2BarRouting','BAR Action Routing'],['v2Stack','Common Stack & FlowPull'],['bff','AUTH002：建立 Queue'],['navigate','BPM008：Navigate']])+
      '</div><div class="atlas-bar-connector"><b>BAR 的兩類協作（非交易專屬 BPM 的固定後續）</b><div class="atlas-branch"><div><span aria-hidden="true">↕</span>BAR ↔ Admin：授權查詢（依配置）</div><div><span aria-hidden="true">↓</span>BAR → Activiti：Task 操作</div></div></div><div class="atlas-pair">'+
      tile('admin','Admin / UMS · 身分與政策','角色、Checker Level、Matrix / Slab、限額；政策維護與執行期規則計算。',[['v2Admin','Admin REST API'],['v2Engine','遠端 / BAR 本地共享引擎']])+
      tile('activiti','Activiti · User BPM','持久化 Process Instance / Task。6038 成功需核決路徑可進入 authorization；Approve / Reject 不保證流程終止。',[['v2Activiti','Task 生命週期'],['approveBpmBoundary','Approve 邊界'],['rejectBpmBoundary','Reject 邊界']])+
      '</div><p class="atlas-note">Admin 與 BAR 共享核心授權類別；BAR 可在本地執行，並非每次均呼叫 Admin HTTP。圖中分支為概念性關係，箭頭不等於同一 transaction。</p>'+
      tile('oracle','Oracle · 資料持久化','政策、EJ、Authorization Queue、Activiti 任務資料是不同責任。',[['v2Oracle','資料責任與獨立狀態'],['queueStateLifecycle','Queue 狀態'],['claimBoundary','Claim 與 ASSIGNEE_']])+
      '</div><section class="atlas-routes"><h3>API Execution Index</h3><p>六支 API 直接定位主畫布；100030 先進外層 BPM 再執行 OP10；各 URI 保留獨立 Mapping 與證據限制。完整 BPMN 證據另可開啟。</p><div class="atlas-route-links">'+
      locate('maker-create/bpm-6037','6037 · Initialize（V1 執行圖）')+locate('maker-create/bpm-100000','100000 · Initialize（V2 執行圖）')+locate('maker-submit/bpm-6038','6038 · Confirm（OP2）')+locate('maker-submit/bpm-100030','100030 · SaveAndConfirmProcess（OP2 → OP10）')+locate('authorize/bpm-6039','6039 · Authorize（V1 執行圖）')+locate('authorize/bpm-6097','6097 · Authorize V2（V2 執行圖）')+record('v2Authorize','6097 · 完整 BPMN 證據')+record('v2Initialize','Initialize V2 · 完整 BPMN 證據')+record('v2EntryAtlas','6079 · Generate Report（版本索引）')+
      '</div><h3>技術證據與執行界線</h3>'+record('v2Architecture','架構研究總索引')+' '+record('architectureRoles','Matrix × Queue × EJ × User BPM')+'</section>';
  }
  return {primary,matches,architecture};
})();
