registerData("nodes/maker-api", {
  "makerApi6037": {
    "title": "POST /transaction/initialize",
    "desc": "BOA_URIS：URI_ID=6037、入口 OPERATION_ID=2。",
    "children": [],
    "relation": "data",
    "related": [
      "v2BffRouting",
      "v2EntryAtlas"
    ]
  },
  "makerMapping6037": {
    "title": "6037 / OP2 · 查找 URI Mapping",
    "desc": "以通路、Entity、URI_ID、TXN_CODE、OPERATION_ID 查找配置；已知 BPM 為 BOA_UTLC_SRVC_PRCSS_001。",
    "children": [],
    "relation": "data",
    "related": [
      "v2Dispatch",
      "v2BffRouting"
    ]
  },
  "makerBpm6037": {
    "title": "載入 Initialize V1",
    "desc": "BFF BPM Definition：BOA_UTLC_SRVC_PRCSS_001 v148。展開所選分支。",
    "children": [],
    "relation": "data",
    "related": [
      "initializeV1Full",
      "v2EntryAtlas",
      "v2Initialize"
    ]
  },
  "makerApi100000": {
    "title": "POST /transaction/v2/initialize",
    "desc": "BOA_URIS：URI_ID=100000、入口 OPERATION_ID=2。",
    "children": [],
    "relation": "data",
    "related": [
      "v2BffRouting",
      "v2EntryAtlas"
    ]
  },
  "makerMapping100000": {
    "title": "100000 / OP2 · 查找 URI Mapping",
    "desc": "以通路、Entity、URI_ID、TXN_CODE、OPERATION_ID 查找配置；已知 BPM 為 BOA_UTLC_SRVC_PRCSS_001_V2。",
    "children": [],
    "relation": "data",
    "related": [
      "v2Dispatch",
      "v2BffRouting"
    ]
  },
  "makerBpm100000": {
    "title": "載入 Initialize V2",
    "desc": "BFF BPM Definition：BOA_UTLC_SRVC_PRCSS_001_V2 v136。展開所選分支。",
    "children": [],
    "relation": "data",
    "related": [
      "v2EntryAtlas",
      "v2Initialize"
    ]
  },
  "makerApi6038": {
    "title": "POST /transaction/confirm",
    "desc": "BOA_URIS：URI_ID=6038、入口 OPERATION_ID=2。",
    "children": [],
    "relation": "data",
    "related": [
      "v2BffRouting",
      "v2EntryAtlas"
    ]
  },
  "makerMapping6038": {
    "title": "6038 / OP2 · 查找 URI Mapping",
    "desc": "以通路、Entity、URI_ID、TXN_CODE、OPERATION_ID 查找配置；已知 BPM 為 BOA_UTLC_SRVC_PRCSS_002。",
    "children": [],
    "relation": "data",
    "related": [
      "v2Dispatch",
      "v2BffRouting"
    ]
  },
  "makerBpm6038": {
    "title": "載入 Confirm（OP2）",
    "desc": "BFF BPM Definition：BOA_UTLC_SRVC_PRCSS_002 v186。展開所選分支。",
    "children": [],
    "relation": "data",
    "related": [
      "v2EntryAtlas",
      "v2Dispatch"
    ]
  },
  "makerApi100030": {
    "title": "POST /orch_api/transaction/save-confirm",
    "desc": "BOA_URIS：URI_ID=100030，入口 OPERATION_ID=2。",
    "children": [],
    "relation": "data",
    "related": [
      "saveConfirmWrapper",
      "saveConfirmMappingInventory",
      "saveConfirmInner",
      "v2EntryAtlas"
    ]
  },
  "makerMapping100030": {
    "title": "100030 / OP2 · 查找 URI Mapping",
    "desc": "TXN_CODE=-1、OP2 指向 SaveAndConfirmProcess，而 OP10 才指向共用 Confirm。",
    "children": [],
    "relation": "data",
    "related": [
      "saveConfirmWrapper",
      "saveConfirmMappingInventory",
      "saveConfirmInner",
      "v2EntryAtlas"
    ]
  },
  "makerBpm100030": {
    "title": "載入 SaveAndConfirmProcess",
    "desc": "v108 外層先 Save，再透過 BusinessProcessor OP10 執行 Confirm；選定成功路徑為靜態條件投影。",
    "children": [],
    "relation": "data",
    "related": [
      "saveConfirmWrapper",
      "saveConfirmMappingInventory",
      "saveConfirmInner",
      "v2EntryAtlas"
    ]
  },
  "initPrepare": {
    "title": "Initialize · 準備交易模型",
    "desc": "從輸入取得交易資訊。",
    "children": [],
    "relation": "data",
    "related": [
      "v2Initialize",
      "v2Activiti"
    ]
  },
  "initType": {
    "title": "Initialize · 解析交易類型",
    "desc": "解析 financial 條件。",
    "children": [],
    "relation": "data",
    "related": [
      "v2Initialize",
      "v2Activiti"
    ]
  },
  "initFinancial": {
    "title": "是否為金融交易？",
    "desc": "yes → BOA_EJ_004 → inLimit；no → BOA_AUTH_001。",
    "children": [],
    "relation": "data",
    "related": [
      "v2Initialize",
      "v2Activiti"
    ]
  },
  "initNeed": {
    "title": "Initialize · 判斷核決需求",
    "desc": "依通用服務查詢授權需求。",
    "children": [],
    "relation": "data",
    "related": [
      "v2Initialize",
      "v2Activiti",
      "v2Engine",
      "v2BarRouting"
    ]
  },
  "initMenu": {
    "title": "Initialize · 解析選單初始化",
    "desc": "解析 menuInitiation。",
    "children": [],
    "relation": "data",
    "related": [
      "v2Initialize",
      "v2Activiti"
    ]
  },
  "initMenuGate": {
    "title": "是否從選單初始化？",
    "desc": "no → BOA_BPM_008 → BFF End；yes → V1 BPM007，V2 SENBACK_INIT。",
    "children": [],
    "relation": "data",
    "related": [
      "v2Initialize",
      "v2Activiti"
    ]
  },
  "initSend": {
    "title": "V2 · 退回初始化 Resolver",
    "desc": "V2 menuInitiation=yes 新增服務。",
    "children": [],
    "relation": "data",
    "related": [
      "v2Initialize",
      "v2Activiti"
    ]
  },
  "initSendGate": {
    "title": "是否已退回初始化？",
    "desc": "原拼字 sendIntiated；no → opType7（delegate OP1）→ BPM007；yes 直接 BPM007。",
    "children": [],
    "relation": "data",
    "related": [
      "v2Initialize",
      "v2Activiti"
    ]
  },
  "initPreOp": {
    "title": "V2 · 前置交易業務分派",
    "desc": "BPMN 節點 opType7，實際 transactionExecutionDelegate.execute(execution,1)。不可稱為 OP7。",
    "children": [],
    "relation": "data",
    "related": [
      "v2Initialize",
      "v2Activiti"
    ]
  },
  "initBar": {
    "title": "Initialize · 建立 User BPM 交易流程",
    "desc": "BAR 初始化流程的共用服務；與 BFF URI 6097 不同。",
    "children": [],
    "relation": "data",
    "related": [
      "v2Initialize",
      "v2Activiti",
      "makerInitialize",
      "v2BarRouting"
    ]
  },
  "initScreen": {
    "title": "V1 · 解析是否需要確認畫面",
    "desc": "BOA_BPM_007 之後解析 confirmRequired。",
    "children": [],
    "relation": "data",
    "related": [
      "v2Initialize",
      "v2Activiti"
    ]
  },
  "initScreenV2": {
    "title": "V2 · 解析是否需要確認畫面",
    "desc": "V2 使用替換後的 Service ID。",
    "children": [],
    "relation": "data",
    "related": [
      "v2Initialize",
      "v2Activiti"
    ]
  },
  "initConfirmGate": {
    "title": "是否需要確認畫面？",
    "desc": "yes → BFF End；no → authorizationRequired Gateway。",
    "children": [],
    "relation": "data",
    "related": [
      "v2Initialize",
      "v2Activiti"
    ]
  },
  "initEnd": {
    "title": "Initialize · BFF End",
    "desc": "本次 wrapper 結束，不代表 User BPM 結束。",
    "children": [],
    "relation": "data",
    "related": [
      "v2Initialize",
      "v2Activiti"
    ]
  },
  "confirmPrepare": {
    "title": "Confirm · 準備交易模型",
    "desc": "讀取輸入交易資料。",
    "children": [],
    "relation": "data",
    "related": [
      "v2Dispatch",
      "v2BarRouting"
    ]
  },
  "confirmFetch": {
    "title": "Confirm · 取得 EJ",
    "desc": "讀取 EJ 交易資料。",
    "children": [],
    "relation": "data",
    "related": [
      "v2Dispatch",
      "v2BarRouting"
    ]
  },
  "confirmRules": {
    "title": "Confirm · 解析業務規則評估條件",
    "desc": "判斷是否執行業務規則評估。",
    "children": [],
    "relation": "data",
    "related": [
      "v2Dispatch",
      "v2BarRouting"
    ]
  },
  "confirmRulesGate": {
    "title": "前置業務例外判斷",
    "desc": "no → OP8 → EJ026；yes → AUTH001。各時點的 exceptionRaised 獨立。",
    "children": [],
    "relation": "data",
    "related": [
      "confirmOtherBranches",
      "v2Dispatch",
      "v2BarRouting"
    ]
  },
  "confirmAuthGate": {
    "title": "是否需要核決？",
    "desc": "authorizationRequired=yes → BOA_EJ_020，no → opType1；兩條路徑的成功出口在 BOA_BPM_008 匯合。免核決不經 AUTH002、不接 Checker。",
    "children": [],
    "relation": "data",
    "related": [
      "confirmOtherBranches",
      "v2Dispatch",
      "v2BarRouting"
    ]
  },
  "confirmSendGate": {
    "title": "Confirm · 選擇送審路徑",
    "desc": "yes → OP6；no 且 exceptionRaised=no → OP1 → AUTH003；no 且 exceptionRaised=yes → 直接 Queue。",
    "children": [],
    "relation": "data",
    "related": [
      "confirmOtherBranches",
      "v2Dispatch",
      "v2BarRouting"
    ]
  },
  "confirmCreateOp": {
    "title": "Confirm · 新交易 Create 分派",
    "desc": "依 URI、交易碼與 OP1 Mapping 呼叫 BFF BPM 或 Business Service。",
    "children": [],
    "relation": "data",
    "related": [
      "v2Dispatch",
      "v2BarRouting"
    ]
  },
  "confirmCheckException": {
    "title": "Confirm · 檢查 Create 業務例外",
    "desc": "新交易 OP1 後檢查例外；所選無例外 → AUTH002。例外成立可經 EJ023 保存後結束。",
    "children": [],
    "relation": "data",
    "related": [
      "v2Dispatch",
      "v2BarRouting"
    ]
  },
  "confirmExceptionGate": {
    "title": "需核決 Create 有例外？",
    "desc": "no → AUTH002；yes → EJ023 → 例外 End。",
    "children": [],
    "relation": "data",
    "related": [
      "confirmOtherBranches",
      "v2Dispatch",
      "v2BarRouting"
    ]
  },
  "confirmNotifyList": {
    "title": "Confirm · 取得通知核決人",
    "desc": "導航後的通知清單節點。",
    "children": [],
    "relation": "data",
    "related": [
      "v2Dispatch",
      "v2BarRouting"
    ]
  },
  "confirmNotify": {
    "title": "Confirm · 通知核決人",
    "desc": "通知服務；通知錯誤邊界另查。",
    "children": [],
    "relation": "data",
    "related": [
      "v2Dispatch",
      "v2BarRouting"
    ]
  },
  "confirmEnd": {
    "title": "Confirm · BFF End",
    "desc": "本次 BFF wrapper 結束；不等於 User BPM End。",
    "children": [],
    "relation": "data",
    "related": [
      "v2Dispatch",
      "v2BarRouting"
    ]
  },
  "confirmOtherBranches": {
    "title": "Confirm v186 · 其他分支與來源",
    "desc": "共用 BPMN 尚有業務規則、已有例外、無需核決與例外出口；這些不等於等待 Checker 的成功主線。",
    "children": [],
    "relation": "data",
    "related": [
      "confirmOracleFull",
      "v2Dispatch",
      "saveConfirmMappingInventory"
    ]
  },
  "confirmRuleOp": {
    "title": "Confirm · 執行業務規則評估",
    "desc": "所選規則評估分支；按 URI / TXN / OP8 Mapping 分派，不代表每筆 Confirm 必經。",
    "children": [],
    "relation": "data",
    "related": [
      "confirmOtherBranches",
      "v2Dispatch"
    ]
  },
  "confirmBizCheck": {
    "title": "Confirm · 檢查業務規則例外",
    "desc": "OP8 後檢查 bizExceptionRaised；yes 進 EJ023 保存例外並 End。",
    "children": [],
    "relation": "data",
    "related": [
      "confirmOtherBranches",
      "v2Dispatch"
    ]
  },
  "confirmBizGate": {
    "title": "規則評估有例外？",
    "desc": "no → AUTH001；yes → EJ023 → 例外 End。",
    "children": [],
    "relation": "data",
    "related": [
      "confirmOtherBranches",
      "v2Dispatch"
    ]
  },
  "initializeV1Full": {
    "title": "Initialize V1 · 完整 BPMN 證據",
    "desc": "6037 對應 v148 的完整保存模型；與 100000 的 V2 模型分開查閱。",
    "children": [],
    "relation": "data",
    "related": [
      "v2Initialize",
      "makerBpm6037"
    ]
  },
  "saveConfirmWrapper": {
    "title": "SaveAndConfirmProcess · 完整外層 BPMN",
    "desc": "100030 HTTP 入口 OP2；v108 外層 Start → BOA_BPM_009 → boa_txn_confirm（BusinessProcessor OP10）→ End。",
    "children": [],
    "relation": "data",
    "related": [
      "makerBpm100030",
      "saveConfirmOp10",
      "saveConfirmMappingInventory"
    ]
  },
  "saveConfirmSave": {
    "title": "Save and Confirm · 先保存",
    "desc": "外層第一個 Service Task 呼叫 BOA_BPM_009；已知共用 BAR Save Binding。",
    "children": [],
    "relation": "data",
    "related": [
      "approveSave",
      "saveConfirmWrapper"
    ]
  },
  "saveConfirmOp10": {
    "title": "Save and Confirm · 呼叫共用 Confirm",
    "desc": "boa_txn_confirm expression 為 businessProcessor.execute(execution,10)；100030 / TXN_CODE=-1 / OP10 映射共用 Confirm。",
    "children": [],
    "relation": "data",
    "related": [
      "saveConfirmWrapper",
      "saveConfirmMappingInventory",
      "v2Dispatch"
    ]
  },
  "saveConfirmInner": {
    "title": "載入共用 Confirm v186",
    "desc": "外層 OP10 分派載入共用 Confirm；下方為符合特定條件的靜態路徑，非個案 trace。",
    "children": [],
    "relation": "data",
    "related": [
      "confirmOracleFull",
      "saveConfirmMappingInventory"
    ]
  },
  "saveConfirmEnd": {
    "title": "SaveAndConfirmProcess · 外層 End",
    "desc": "內層 Confirm 正常返回後抵達外層 End；BFF End 不等同 User BPM End。",
    "children": [],
    "relation": "data",
    "related": [
      "saveConfirmWrapper",
      "v2Activiti"
    ]
  },
  "saveConfirmMappingInventory": {
    "title": "100030 · 全部交易與 Operation Mapping",
    "desc": "共 28 筆：OP2/OP10 各 1 筆，OP1/OP3 各 13 筆；無 OP6/OP8 Mapping。",
    "children": [],
    "relation": "data",
    "related": [
      "saveConfirmWrapper",
      "v2Dispatch"
    ]
  },
  "confirmOracleFull": {
    "title": "Confirm v186 · Oracle 完整 BPMN",
    "desc": "重新解析部署 XML，保留全部 Service Task、Gateway、Event 與 Sequence Flow。",
    "children": [],
    "relation": "data",
    "related": [
      "confirmOtherBranches",
      "saveConfirmMappingInventory"
    ]
  },
  "saveConfirmSkipRules": {
    "title": "100030 · 前置業務例外判斷",
    "desc": "yes → AUTH001；no → OP8。100030 的 OP8 查無 Mapping，仍保留 BPMN 靜態分支，不推定實際執行。",
    "children": [],
    "relation": "data",
    "related": [
      "confirmOracleFull",
      "saveConfirmMappingInventory"
    ]
  },
  "saveConfirmSendGate": {
    "title": "100030 · 退回與例外條件",
    "desc": "yes → OP6（100030 無配置）；no 且 exceptionRaised=no → OP1；no 且 exceptionRaised=yes → AUTH002。",
    "children": [],
    "relation": "data",
    "related": [
      "confirmOracleFull",
      "saveConfirmMappingInventory"
    ]
  },
  "confirmNoCreate": {
    "title": "免核決 · 執行 Create",
    "desc": "authorizationRequired=no → opType1 → BOA_AUTH_003。",
    "children": [],
    "relation": "data",
    "related": [
      "confirmOracleFull",
      "confirmOtherBranches",
      "v3TransactionMappings"
    ]
  },
  "confirmNoCheck": {
    "title": "免核決 · Create 例外檢查",
    "desc": "原始節點 BOA_AUTH_003；後續 Gateway 的 no 到 OP3，yes 到 BOA_EJ_023 → 例外 End。",
    "children": [],
    "relation": "data",
    "related": [
      "confirmOracleFull",
      "confirmOtherBranches",
      "v3TransactionMappings"
    ]
  },
  "confirmNoFirstGate": {
    "title": "免核決 Create 有例外？",
    "desc": "no → OP3；yes → EJ023 → 例外 End。",
    "children": [],
    "relation": "data",
    "related": [
      "confirmOracleFull",
      "confirmOtherBranches",
      "v3TransactionMappings"
    ]
  },
  "confirmNoApproval": {
    "title": "免核決 · 執行 Approval",
    "desc": "Create 無例外後執行 OP3；依本 URI 與交易碼分派。",
    "children": [],
    "relation": "data",
    "related": [
      "confirmOracleFull",
      "confirmOtherBranches",
      "v3TransactionMappings"
    ]
  },
  "confirmNoCheck2": {
    "title": "免核決 · Approval 例外檢查",
    "desc": "原始 BPMN 節點 BOA_AUTH_003_1 呼叫 BOA_AUTH_003。",
    "children": [],
    "relation": "data",
    "related": [
      "confirmOracleFull",
      "confirmOtherBranches",
      "v3TransactionMappings"
    ]
  },
  "confirmNoSecondGate": {
    "title": "免核決 Approval 有例外？",
    "desc": "no → BPM008；yes → EJ023 → 例外 End。",
    "children": [],
    "relation": "data",
    "related": [
      "confirmOracleFull",
      "confirmOtherBranches",
      "v3TransactionMappings"
    ]
  }
});
