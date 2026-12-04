registerData("nodes/architecture-v2", {
  "v2Architecture": {
    "title": "四大元件協作架構",
    "desc": "BFF 編排請求；BAR 執行 EJ、Queue 與流程服務；Admin/UMS 維護身分及政策並提供規則計算；Activiti User BPM 持久化工作位置。Oracle 保存各類資料。",
    "children": [],
    "relation": "data",
    "related": [
      "architectureRoles",
      "v2BffRouting",
      "v2BarRouting",
      "v2Stack",
      "v2Dispatch",
      "v2Admin",
      "v2Engine",
      "v2Activiti",
      "v2Oracle",
      "v2EntryAtlas"
    ]
  },
  "v2BffRouting": {
    "title": "BFF API 入口及路由",
    "desc": "BOA_URIS 定義 URI 與入口 Operation；BOA_URI_TXN_BPM_PROCESS_MPNG 依 URI、通路、Entity、交易碼及 Operation 解析 BPM_PROCESS_ID 或 BIZ_SERVICE_ID。",
    "children": [],
    "relation": "data",
    "related": [
      "v2EntryAtlas",
      "v2Dispatch"
    ]
  },
  "v2BarRouting": {
    "title": "BAR Action 路由",
    "desc": "BAR REST 由 Action Configuration 找到 Business Process；Common Stack 4 再依配置展開流程。",
    "children": [],
    "relation": "data",
    "related": [
      "v2Stack",
      "v2Engine",
      "navigate"
    ]
  },
  "v2Stack": {
    "title": "Common Stack 與 FlowPull",
    "desc": "Common Stack 4 是動態執行模板；flow-pull type=4 依 Action Mapping 取得 Business Process，將 Flow 展開至清單。",
    "children": [],
    "relation": "data",
    "related": [
      "v2BarRouting",
      "approveBpmBoundary"
    ]
  },
  "v2Dispatch": {
    "title": "交易專屬 BPM / Service 動態分派",
    "desc": "共用 Confirm v186 的 OP1/3/6/8 依交易配置分派；BusinessProcessor 優先 BIZ_SERVICE_ID，否則 BPM_PROCESS_ID。BFF 可執行另一個 BPMN，不必先經 BAR。",
    "children": [],
    "relation": "data",
    "related": [
      "confirm",
      "put",
      "v2TradeCase"
    ]
  },
  "v2TradeCase": {
    "title": "533031：交易專屬 BPM 教學案例",
    "desc": "6038 預設 OP2 進入共用 Confirm，若執行 OP1 則可分派到 bpm_trade_twct_4001；OP3 為 bpm_trade_twct_4002；OP6 是 springsInvoker 配置。",
    "children": [],
    "relation": "data",
    "related": [
      "v2Dispatch"
    ]
  },
  "v2Admin": {
    "title": "Admin / UMS：政策與執行期規則",
    "desc": "Admin 12.2.2 是 Spring Boot 可執行 JAR，提供使用者、角色、Checker Level、限額、Matrix/Slab 維護及核決規則查詢。",
    "children": [],
    "relation": "data",
    "related": [
      "v2Engine",
      "matrix",
      "slab"
    ]
  },
  "v2Engine": {
    "title": "BAR / Admin 共用授權規則引擎",
    "desc": "BAR CB_AU_001 → UmsService.fetchInitAuthorizersFromAuthMatrix，可依配置呼叫 Admin REST 或 BAR 本機 TransactionAuthorizationServices。兩個 JAR 內嵌同名 12.2.2 授權類別 SHA-256 一致。",
    "children": [],
    "relation": "data",
    "related": [
      "v2Admin",
      "v2BarRouting",
      "initialQuery",
      "approveStageCalc"
    ]
  },
  "v2Activiti": {
    "title": "Activiti User BPM 與交易狀態界線",
    "desc": "BAR 透過流程服務操作 User BPM；6038 需核決成功路徑可由 summary 推進至 authorization。Queue、EJ 與 User Task 獨立追蹤。",
    "children": [],
    "relation": "data",
    "related": [
      "navigate",
      "approveBpmBoundary",
      "rejectBpmBoundary",
      "sendBackComplete"
    ]
  },
  "v2Oracle": {
    "title": "Oracle 資料責任與獨立狀態",
    "desc": "Matrix/Slab 是政策；EJ 保存交易狀態；Queue 保存核決工作；Activiti 表保存實例與任務。",
    "children": [],
    "relation": "data",
    "related": [
      "matrix",
      "slab",
      "persist",
      "queueStateLifecycle",
      "claimBoundary"
    ]
  },
  "v2EntryAtlas": {
    "title": "共用交易 API 與 BPM 版本索引",
    "desc": "共用交易 URI 與 BPM Process Definition 對應，包含 Initialize/Authorize V2。",
    "children": [],
    "relation": "data",
    "related": [
      "v2BffRouting",
      "v2Dispatch",
      "makerInitialize",
      "confirm",
      "checkerApprove",
      "v2Initialize",
      "v2Authorize",
      "authApi6039",
      "authApi6097",
      "makerApi6037",
      "makerApi100000",
      "makerApi6038",
      "makerApi100030",
      "confirmOtherBranches",
      "saveConfirmWrapper",
      "saveConfirmMappingInventory",
      "confirmOracleFull"
    ]
  },
  "v2Initialize": {
    "title": "Initialize V2｜獨立版本證據",
    "desc": "v136 於 menuInitiation=yes 時新增 BOA_SENBACK_INIT → sendIntiated；no 走前置 OP1（節點 opType7）再進 BOA_BPM_007；yes 直接進 BOA_BPM_007。Confirm screen resolver 改為 BOA_EJ_021_v2。",
    "children": [],
    "relation": "data",
    "related": [
      "v2EntryAtlas",
      "v2BffRouting",
      "v2Dispatch",
      "v2Activiti"
    ]
  },
  "v2Authorize": {
    "title": "Authorize V2｜獨立版本證據",
    "desc": "相對於 6039 v187，6097 v2 的 approvalCompleted=yes 路徑 OP3 後直接接 AUTH008_2，不含 v187 的 OP10 與 BPM009；sendBack 走 OP5 → AUTH008_1 → BOA_BPM_008_v2。",
    "children": [],
    "relation": "data",
    "related": [
      "v2EntryAtlas",
      "v2BffRouting",
      "v2Dispatch",
      "v2Activiti",
      "authBpm6097",
      "authBpm6039"
    ]
  }
});
