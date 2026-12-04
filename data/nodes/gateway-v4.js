registerData("nodes/gateway-v4", {
  "initLimit": {
    "title": "Initialize · 查核交易限額",
    "desc": "financial=yes 才執行；inLimit=yes → AUTH001，no → End。",
    "children": [],
    "relation": "data",
    "related": [
      "initializeV1Full",
      "v2Initialize"
    ]
  },
  "initLimitGate": {
    "title": "交易限額是否允許？",
    "desc": "yes 接 AUTH001；no 直接到原始 End。",
    "children": [],
    "relation": "data",
    "related": [
      "initializeV1Full",
      "v2Initialize"
    ]
  },
  "initLimitEnd": {
    "title": "Initialize · 限額未通過出口",
    "desc": "未進 BPM007；不接新建交易表單。",
    "children": [],
    "relation": "data",
    "related": [
      "initializeV1Full",
      "v2Initialize"
    ]
  },
  "initNavigate": {
    "title": "Initialize · 非選單導航",
    "desc": "menuInitiation=no → BPM008 → BFF End；不直接假定是新建交易。",
    "children": [],
    "relation": "data",
    "related": [
      "initializeV1Full",
      "v2Initialize"
    ]
  },
  "initNavigateEnd": {
    "title": "Initialize · 導航出口",
    "desc": "BPM008 後結束本次 Service BPM；下一個 Task 依 User BPM。",
    "children": [],
    "relation": "data",
    "related": [
      "initializeV1Full",
      "v2Initialize"
    ]
  },
  "initAuthGate": {
    "title": "Initialize · 是否需要核決？",
    "desc": "confirmRequired=no 才判斷：yes → EJ020；no → OP1。",
    "children": [],
    "relation": "data",
    "related": [
      "initializeV1Full",
      "v2Initialize"
    ]
  },
  "initDirectEnd": {
    "title": "Initialize · 免核決直接處理出口",
    "desc": "兩次 AUTH003 判斷無例外後的 End；不推定 User BPM 完成。",
    "children": [],
    "relation": "data",
    "related": [
      "initializeV1Full",
      "v2Initialize"
    ]
  },
  "initQueueEnd": {
    "title": "Initialize · 核決工作出口",
    "desc": "AUTH002 → BAR_USR_017 → BOA_USR_018 → End；本段未經 BPM008。",
    "children": [],
    "relation": "data",
    "related": [
      "initializeV1Full",
      "v2Initialize"
    ]
  },
  "initExceptionEJ": {
    "title": "Initialize · 保存業務例外",
    "desc": "三個 exceptionRaised=yes 出口均匯入 EJ023，再接 AUTH002。",
    "children": [],
    "relation": "data",
    "related": [
      "initializeV1Full",
      "v2Initialize"
    ]
  },
  "initDirectCheck": {
    "title": "Initialize · Create 例外檢查",
    "desc": "免核決 OP1 後；no → OP3，yes → EJ023。",
    "children": [],
    "relation": "data",
    "related": [
      "initializeV1Full",
      "v2Initialize"
    ]
  },
  "initDirectCheck2": {
    "title": "Initialize · Approval 例外檢查",
    "desc": "免核決 OP3 後；no → End，yes → EJ023。",
    "children": [],
    "relation": "data",
    "related": [
      "initializeV1Full",
      "v2Initialize"
    ]
  },
  "initQueueCheck": {
    "title": "Initialize · 需核決 Create 例外檢查",
    "desc": "需核決 OP1 後；no → AUTH002，yes → EJ023。",
    "children": [],
    "relation": "data",
    "related": [
      "initializeV1Full",
      "v2Initialize"
    ]
  },
  "initExGate": {
    "title": "Initialize · 業務例外條件",
    "desc": "每個 Gateway 分別判斷；yes 到 EJ023；no 依所在位置接續。",
    "children": [],
    "relation": "data",
    "related": [
      "initializeV1Full",
      "v2Initialize"
    ]
  },
  "initSendBackGate": {
    "title": "Initialize · 是否退回重送？",
    "desc": "yes → OP6；no → OP1 → AUTH003_02。",
    "children": [],
    "relation": "data",
    "related": [
      "initializeV1Full",
      "v2Initialize"
    ]
  },
  "confirmExceptionEJ": {
    "title": "Confirm · 保存業務例外",
    "desc": "業務規則或 AUTH003 的例外出口匯入 EJ023。",
    "children": [],
    "relation": "data",
    "related": [
      "confirmOracleFull"
    ]
  },
  "confirmExceptionEnd": {
    "title": "Confirm · 業務例外出口",
    "desc": "EJ023 → 獨立 End；不經 BPM008，不直接接 Checker。",
    "children": [],
    "relation": "data",
    "related": [
      "confirmOracleFull"
    ]
  },
  "confirmExistingException": {
    "title": "Confirm · 既有例外條件",
    "desc": "EJ020 後的第三條條件直接到 AUTH002；不執行 OP1。",
    "children": [],
    "relation": "data",
    "related": [
      "confirmOracleFull"
    ]
  },
  "initDirectOp1": {
    "title": "Initialize · 免核決 Create",
    "desc": "confirmRequired=no、authorizationRequired=no 時執行 OP1，接 BOA_AUTH_003。",
    "children": [],
    "relation": "data",
    "related": [
      "initializeV1Full",
      "v2Initialize",
      "v3TransactionMappings"
    ]
  },
  "initDirectOp3": {
    "title": "Initialize · 免核決 Approval",
    "desc": "BOA_AUTH_003 無例外才進 OP3，接 BOA_AUTH_003_1。",
    "children": [],
    "relation": "data",
    "related": [
      "initializeV1Full",
      "v2Initialize",
      "v3TransactionMappings"
    ]
  },
  "initQueueOp1": {
    "title": "Initialize · 需核決 Create",
    "desc": "confirmRequired=no、authorizationRequired=yes、sendBackAction=no；後續 BOA_AUTH_003_02。",
    "children": [],
    "relation": "data",
    "related": [
      "initializeV1Full",
      "v2Initialize",
      "v3TransactionMappings"
    ]
  },
  "initQueueOp6": {
    "title": "Initialize · 需核決退回更新",
    "desc": "sendBackAction=yes → OP6 → AUTH002。需另核對該 URI、交易碼的 Mapping，不由 BPMN 節點推定有配置。",
    "children": [],
    "relation": "data",
    "related": [
      "initializeV1Full",
      "v2Initialize",
      "v3TransactionMappings"
    ]
  },
  "initResolveSendBack": {
    "title": "Initialize · 解析退回條件",
    "desc": "authorizationRequired=yes 後解析 sendBackAction；下一個 Gateway 選 OP1 或 OP6。",
    "children": [],
    "relation": "data",
    "related": [
      "initializeV1Full",
      "v2Initialize",
      "v3TransactionMappings"
    ]
  }
});
