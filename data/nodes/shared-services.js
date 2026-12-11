registerData("nodes/shared-services", {
  "sharedAuth001": {
    "title": "BOA_AUTH_001",
    "desc": "四個已建模呼叫位置共用同一服務定義；本卡只展示共用 Binding，不會合併不同 BPMN invocation 或推定相同核決結果。",
    "children": [],
    "relation": "data",
    "related": [
      "initNeed",
      "need",
      "sharedAuth001Route",
      "sharedAuth001Process",
      "sharedAuth001Policy"
    ]
  },
  "sharedAuth001Route": {
    "title": "BAR · 核決需求 REST 路由",
    "desc": "共用 BFF Service 呼叫 BAR 核決需求 API，透過 Action Configuration 分派。",
    "children": [],
    "relation": "data",
    "related": [
      "v2BarRouting",
      "sharedAuth001Process"
    ]
  },
  "sharedAuth001Process": {
    "title": "BAR · 核決需求 Business Process",
    "desc": "Action 6126 對應 process_bar_023。這是配置分派，不等於固定的 Runtime Trace。",
    "children": [],
    "relation": "data",
    "related": [
      "sharedAuth001Route",
      "sharedAuth001Policy",
      "v2Stack"
    ]
  },
  "sharedAuth001Policy": {
    "title": "核決規則 · 本機或 Admin 路徑",
    "desc": "既有研究定位 CB_AU_001 → UmsService.fetchInitAuthorizersFromAuthMatrix；依配置可能呼叫 Admin REST 或 BAR 本機 TransactionAuthorizationServices。實際有效分支及完整 I/O、變數產生點仍待驗。",
    "children": [],
    "relation": "data",
    "related": [
      "v2Engine",
      "v2Admin",
      "dispatch"
    ]
  },
  "sharedAuth002Route": {
    "title": "共用 AUTH002 · REST Binding",
    "desc": "AuthorizationQueueInsertationRqTransfomer 準備請求。",
    "children": [],
    "relation": "data",
    "related": [
      "rest",
      "v2BarRouting"
    ]
  },
  "sharedAuth002Process": {
    "title": "共用 AUTH002 · BAR Process",
    "desc": "FetchTransactionDetails → ExceptionInsertionRestPrepareInput → AUTHWF2010。詳細子圖沿用原始 AUTH002 教學流程。",
    "children": [],
    "relation": "data",
    "related": [
      "process",
      "fetch",
      "prepare",
      "authwf"
    ]
  },
  "sharedAuth002": {
    "title": "BOA_AUTH_002",
    "desc": "建立 Authorization Queue／Business Exception；實際核決路徑與寫入資料依交易上下文。",
    "children": [],
    "relation": "data",
    "related": [
      "bff",
      "sharedAuth002Route",
      "sharedAuth002Process"
    ]
  },
  "sharedEj001Request": {
    "title": "共用 EJ001 · Request Transformer",
    "desc": "由 BFF service binding 轉換查詢交易請求。",
    "children": [],
    "relation": "data",
    "related": [
      "confirmFetch",
      "approveFetch"
    ]
  },
  "sharedEj001Route": {
    "title": "共用 EJ001 · EJ 查詢路由",
    "desc": "依 BAR Action 配置取得 EJ；不等同 Queue 查詢或 User Task 查詢。",
    "children": [],
    "relation": "data",
    "related": [
      "v2BarRouting",
      "approveFetch"
    ]
  },
  "sharedEj001Response": {
    "title": "共用 EJ001 · Response Transformer",
    "desc": "將 BAR 回傳轉換成 BFF 資料模型；精確欄位及個案值待查。",
    "children": [],
    "relation": "data",
    "related": [
      "confirmFetch",
      "approveFetch"
    ]
  },
  "sharedEj001": {
    "title": "BOA_EJ_001",
    "desc": "讀取既有 EJ 交易資料。同一服務 ID、BFF Binding；Authorize V2 下游未獨立重驗。",
    "children": [],
    "relation": "data",
    "related": [
      "confirmFetch",
      "approveFetch",
      "authV2Fetch",
      "sharedEj001Request",
      "sharedEj001Route",
      "sharedEj001Response"
    ]
  },
  "sharedEj006Java": {
    "title": "共用 EJ006 · 本機 Java Binding",
    "desc": "直接呼叫 BFF Java Service bean；不是 BAR REST。精確輸入、輸出與實作欄位待查。",
    "children": [],
    "relation": "data",
    "related": [
      "initPrepare",
      "confirmPrepare",
      "approvePrepare",
      "authV2Prepare"
    ]
  },
  "sharedEj006": {
    "title": "BOA_EJ_006",
    "desc": "準備交易明細模型；各 API 的輸入上下文不同。",
    "children": [],
    "relation": "data",
    "related": [
      "initPrepare",
      "confirmPrepare",
      "approvePrepare",
      "authV2Prepare",
      "sharedEj006Java"
    ]
  },
  "sharedBpm008Route": {
    "title": "共用 Navigate · BAR Routing",
    "desc": "V1 Navigate 配置；不含 BOA_BPM_008_v2。",
    "children": [],
    "relation": "data",
    "related": [
      "navigate",
      "sendBackNavigate",
      "initNavigate"
    ]
  },
  "sharedBpm008Tasks": {
    "title": "共用 Navigate · Task 與變數",
    "desc": "定位目前 Task、讀取 EJ、查核矩陣、更新 Task variables。",
    "children": [],
    "relation": "data",
    "related": [
      "sendBackFindTask",
      "sendBackVariables",
      "v2Activiti"
    ]
  },
  "sharedBpm008Complete": {
    "title": "共用 Navigate · 推進工作",
    "desc": "依 User BPM 完成當前 Task、找下一 Task 並更新 EJ；之後另有業務例外判斷。目的地由各 invocation 決定。",
    "children": [],
    "relation": "data",
    "related": [
      "sendBackComplete",
      "navigate",
      "v2Activiti"
    ]
  },
  "sharedBpm008": {
    "title": "BOA_BPM_008",
    "desc": "Navigate 共用 V1 Binding。Initialize 非選單導航、Confirm 及 Checker Send Back 呼叫共用服務；各 Task 目的地不合併。",
    "children": [],
    "relation": "data",
    "related": [
      "initNavigate",
      "navigate",
      "sendBackNavigate",
      "sharedBpm008Route",
      "sharedBpm008Tasks",
      "sharedBpm008Complete"
    ]
  },
  "sharedBpm009Route": {
    "title": "共用 Save · BAR Routing",
    "desc": "Save 是保存資料，不是 Task Complete。",
    "children": [],
    "relation": "data",
    "related": [
      "approveSave",
      "saveConfirmSave"
    ]
  },
  "sharedBpm009Form": {
    "title": "共用 Save · 保存表單",
    "desc": "定位 Task，取得及保存 formData／Business Attributes。",
    "children": [],
    "relation": "data",
    "related": [
      "approveSave",
      "saveConfirmSave"
    ]
  },
  "sharedBpm009EJ": {
    "title": "共用 Save · 更新 EJ",
    "desc": "更新 EJ BPM Details；未執行 WFMSRV0022。",
    "children": [],
    "relation": "data",
    "related": [
      "approveSave",
      "saveConfirmSave"
    ]
  },
  "sharedBpm009": {
    "title": "BOA_BPM_009",
    "desc": "SaveAndConfirm 外層 Save 與 Authorize V1 最終核准的 Save 共用 Binding；不同 invocation 的資料仍獨立。",
    "children": [],
    "relation": "data",
    "related": [
      "approveSave",
      "saveConfirmSave",
      "sharedBpm009Route",
      "sharedBpm009Form",
      "sharedBpm009EJ"
    ]
  }
});
