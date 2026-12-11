registerData("catalog", {
  "approveCheckType": {
    "group": "approve",
    "title": "辨別核決類型",
    "tech": "AuthorizationBizExcptnTypeDecider",
    "layer": "bar",
    "effects": [],
    "path": [
      "authorize",
      "bpm-6039",
      "completion",
      "type"
    ]
  },
  "approveQueueInput": {
    "group": "approve",
    "title": "取得核決運算紀錄",
    "tech": "fetchQueueTransactionMatrixDetails · Previous Approvers List",
    "layer": "bar",
    "effects": [
      "queue-read"
    ],
    "path": [
      "authorize",
      "bpm-6039",
      "completion",
      "remaining",
      "queue-input"
    ]
  },
  "approveStageCalc": {
    "group": "approve",
    "title": "判斷目前 Stage 是否滿足",
    "tech": "TransactionAuthorizationServices.getNextAuthorizer · levelCount / stageCount",
    "layer": "bar",
    "effects": [],
    "path": [
      "authorize",
      "bpm-6039",
      "completion",
      "remaining",
      "stage"
    ]
  },
  "approvePathCalc": {
    "group": "approve",
    "title": "判斷是否仍有後續核決要求",
    "tech": "getNextStageApproversFromMatrix · pathCompleted",
    "layer": "bar",
    "effects": [],
    "path": [
      "authorize",
      "bpm-6039",
      "completion",
      "remaining",
      "path"
    ]
  },
  "approveOverall": {
    "group": "approve",
    "title": "判斷整體核決要求是否滿足",
    "tech": "AuthorizationCheckNextAuthorizers.decide",
    "layer": "bar",
    "effects": [
      "queue-read"
    ],
    "path": [
      "authorize",
      "bpm-6039",
      "completion",
      "overall"
    ]
  },
  "approveBarResponse": {
    "group": "approve",
    "title": "回傳完成預判結果",
    "tech": "AuthorizationQueueUpdationTransformer · flow_4.0 Result",
    "layer": "response",
    "effects": [],
    "path": [
      "authorize",
      "bpm-6039",
      "completion",
      "bar-response"
    ]
  },
  "approveExceptionAuth": {
    "group": "approve",
    "title": "處理核准後的例外核決",
    "tech": "BOA_AUTH_009",
    "layer": "bff",
    "effects": [],
    "path": [
      "authorize",
      "bpm-6039",
      "final",
      "exception-auth"
    ]
  },
  "approveExceptionEJ": {
    "group": "approve",
    "title": "執行例外分支的交易後續",
    "tech": "BOA_EJ_007",
    "layer": "bff",
    "effects": [],
    "path": [
      "authorize",
      "bpm-6039",
      "final",
      "exception-ej"
    ]
  },
  "approveUpdateConcept": {
    "group": "approve",
    "title": "實際核決更新的責任分工",
    "tech": "POST /authorization/authorize · Common Stack 3 · updateAuthQueue"
  },
  "approveBpmBoundary": {
    "group": "approve",
    "title": "核准結果與持久化流程的關係",
    "tech": "BOA_BPM_009 · Stack 3 skipBpm · User BPM v146"
  },
  "v2Architecture": {
    "group": "architecture-v2",
    "title": "四大元件協作架構",
    "tech": "BFF × BAR × Admin × Activiti",
    "system": "shared"
  },
  "v2BffRouting": {
    "group": "architecture-v2",
    "title": "BFF API 入口及路由",
    "tech": "BOA_URIS / BOA_URI_TXN_BPM_PROCESS_MPNG",
    "system": "bff"
  },
  "v2BarRouting": {
    "group": "architecture-v2",
    "title": "BAR Action 路由",
    "tech": "HBC_TXN_ACTION_CONFIG / HBC_TXN_ACTION_BIZ_PROS_CONFIG",
    "system": "bar"
  },
  "v2Stack": {
    "group": "architecture-v2",
    "title": "Common Stack 與 FlowPull",
    "tech": "ExecutionServiceStackBuilder / CommonStackFlowsExecutor",
    "system": "bar"
  },
  "v2Dispatch": {
    "group": "architecture-v2",
    "title": "交易專屬 BPM / Service 動態分派",
    "tech": "TransactionExecutionDelegate / BusinessProcessor.java:40–121",
    "system": "bff"
  },
  "v2TradeCase": {
    "group": "architecture-v2",
    "title": "533031：交易專屬 BPM 教學案例",
    "tech": "TXN_CODE 533031 / bpm_trade_twct_4001 / bpm_trade_twct_4002",
    "system": "bff"
  },
  "v2Admin": {
    "group": "architecture-v2",
    "title": "Admin / UMS：政策與執行期規則",
    "tech": "admin-12.2.2-rest-api.jar / BancsRestWebservicesServer",
    "system": "admin"
  },
  "v2Engine": {
    "group": "architecture-v2",
    "title": "BAR / Admin 共用授權規則引擎",
    "tech": "channels-framework-transaction-12.2.2.jar / TransactionAuthorizationServices",
    "system": "shared"
  },
  "v2Activiti": {
    "group": "architecture-v2",
    "title": "Activiti User BPM 與交易狀態界線",
    "tech": "BOA_UTLC_USR_PRCSS_001 / WFMSRV0022",
    "system": "activiti"
  },
  "v2Oracle": {
    "group": "architecture-v2",
    "title": "Oracle 資料責任與獨立狀態",
    "tech": "PRD_TXN_AUTH_MATRIX / PRD_TXN_AUTH_SLAB_DEFN / HBC_TXN_DTL / HBC_TXN_AUTH_QUEUE_DTL / BOA_ACT_HI_TASKINST",
    "system": "oracle"
  },
  "v2EntryAtlas": {
    "group": "architecture-v2",
    "title": "共用交易 API 與 BPM 版本索引",
    "tech": "6037 / 6038 / 6039 / 6097 / 100000 / 6079 / 100030",
    "system": "bff"
  },
  "v2Initialize": {
    "group": "architecture-v2",
    "title": "Initialize V2｜獨立版本證據",
    "tech": "100000 / BOA_UTLC_SRVC_PRCSS_001_V2",
    "system": "bff"
  },
  "v2Authorize": {
    "group": "architecture-v2",
    "title": "Authorize V2｜獨立版本證據",
    "tech": "6097 / BOA_UTLC_SRVC_PRCSS_003_v2",
    "system": "bff"
  },
  "authApi6039": {
    "group": "authorize-api",
    "title": "POST /transaction/authorize",
    "tech": "URI_ID=6039 · OP2",
    "layer": "bff",
    "effects": [],
    "path": [
      "authorize",
      "api-6039"
    ]
  },
  "authMapping6039": {
    "group": "authorize-api",
    "title": "6039 / OP2 · 查找 URI Mapping",
    "tech": "BOA_URI_TXN_BPM_PROCESS_MPNG",
    "layer": "bff",
    "effects": [],
    "path": [
      "authorize",
      "mapping-6039"
    ]
  },
  "authBpm6039": {
    "group": "authorize-api",
    "title": "載入 Authorize V1",
    "tech": "BOA_UTLC_SRVC_PRCSS_003 · v187",
    "layer": "bff",
    "effects": [],
    "path": [
      "authorize",
      "bpm-6039"
    ]
  },
  "authApi6097": {
    "group": "authorize-api",
    "title": "POST /transaction/v2/authorize",
    "tech": "URI_ID=6097 · OP2",
    "layer": "bff",
    "effects": [],
    "path": [
      "authorize",
      "api-6097"
    ]
  },
  "authMapping6097": {
    "group": "authorize-api",
    "title": "6097 / OP2 · 查找 URI Mapping",
    "tech": "BOA_URI_TXN_BPM_PROCESS_MPNG",
    "layer": "bff",
    "effects": [],
    "path": [
      "authorize",
      "mapping-6097"
    ]
  },
  "authBpm6097": {
    "group": "authorize-api",
    "title": "載入 Authorize V2",
    "tech": "BOA_UTLC_SRVC_PRCSS_003_v2 · v2",
    "layer": "bff",
    "effects": [],
    "path": [
      "authorize",
      "bpm-6097"
    ]
  },
  "authRekeyGate": {
    "group": "authorize-api",
    "title": "Rekey 驗證結果",
    "tech": "rekeyValidated",
    "layer": "bff",
    "effects": [],
    "path": [
      "authorize",
      "bpm-6039",
      "rekey-gate"
    ]
  },
  "authActionGate": {
    "group": "authorize-api",
    "title": "選擇核決動作",
    "tech": "authorizerAction",
    "layer": "bff",
    "effects": [],
    "path": [
      "authorize",
      "bpm-6039",
      "decide"
    ]
  },
  "authCompletionGate": {
    "group": "authorize-api",
    "title": "是否已滿足核決要求",
    "tech": "approvalCompleted",
    "layer": "bff",
    "effects": [],
    "path": [
      "authorize",
      "bpm-6039",
      "completion-gate"
    ]
  },
  "authExceptionGate": {
    "group": "authorize-api",
    "title": "是否有業務例外",
    "tech": "exceptionRaised",
    "layer": "bff",
    "effects": [],
    "path": [
      "authorize",
      "bpm-6039",
      "final",
      "exceptions"
    ]
  },
  "authSendBackGate": {
    "group": "authorize-api",
    "title": "是否為退回操作",
    "tech": "authorizerAction = sendBack?",
    "layer": "bff",
    "effects": [],
    "path": [
      "authorize",
      "bpm-6039",
      "partial",
      "sendback-gate"
    ]
  },
  "authAfterNavigateGate": {
    "group": "authorize-api",
    "title": "導航後核決動作判斷",
    "tech": "authorizerAction = approve?",
    "layer": "bff",
    "effects": [],
    "path": [
      "authorize",
      "bpm-6039",
      "sendback",
      "notify-gate"
    ]
  },
  "authEnd": {
    "group": "authorize-api",
    "title": "BFF Service BPM End",
    "tech": "BFF End Event",
    "layer": "bff",
    "effects": [],
    "path": [
      "authorize",
      "bpm-6039",
      "final",
      "end-no"
    ]
  },
  "authRekeyEnd": {
    "group": "authorize-api",
    "title": "BFF End · Rekey 未通過",
    "tech": "rekeyValidated=no → End",
    "layer": "bff",
    "effects": [],
    "path": [
      "authorize",
      "bpm-6039",
      "rekey-end"
    ]
  },
  "authOpDispatch": {
    "group": "authorize-api",
    "title": "交易專屬 OP 分派（Authorize）",
    "tech": "TransactionExecutionDelegate / BusinessProcessor",
    "layer": "bff",
    "effects": []
  },
  "authNavigateV2": {
    "group": "authorize-api",
    "title": "V2 退回導航",
    "tech": "BOA_BPM_008_v2",
    "layer": "bff",
    "effects": [],
    "path": [
      "authorize",
      "bpm-6097",
      "sendback-navigate"
    ]
  },
  "authV2Prepare": {
    "group": "authorize-api",
    "title": "V2 準備交易模型",
    "tech": "BOA_EJ_006",
    "layer": "bff",
    "effects": [],
    "path": [
      "authorize",
      "bpm-6097",
      "prepare"
    ]
  },
  "authV2Fetch": {
    "group": "authorize-api",
    "title": "V2 取得 EJ 交易資料",
    "tech": "BOA_EJ_001",
    "layer": "bff",
    "effects": [],
    "path": [
      "authorize",
      "bpm-6097",
      "fetch"
    ]
  },
  "authV2Rekey": {
    "group": "authorize-api",
    "title": "V2 驗證覆核資料",
    "tech": "BOA_REKEY_002",
    "layer": "bff",
    "effects": [],
    "path": [
      "authorize",
      "bpm-6097",
      "rekey"
    ]
  },
  "authV2Resolver": {
    "group": "authorize-api",
    "title": "V2 解析核決動作",
    "tech": "BOA_EJ_019",
    "layer": "bff",
    "effects": [],
    "path": [
      "authorize",
      "bpm-6097",
      "ej019"
    ]
  },
  "authV2Check": {
    "group": "authorize-api",
    "title": "V2 判斷核決完成需求",
    "tech": "BOA_AUTH_010",
    "layer": "bff",
    "effects": [],
    "path": [
      "authorize",
      "bpm-6097",
      "completion"
    ]
  },
  "authV2Op3": {
    "group": "authorize-api",
    "title": "V2 執行交易核准操作",
    "tech": "OP3 · transactionExecutionDelegate",
    "layer": "bff",
    "effects": [],
    "path": [
      "authorize",
      "bpm-6097",
      "op3"
    ]
  },
  "authV2Op4": {
    "group": "authorize-api",
    "title": "V2 執行交易拒絕操作",
    "tech": "OP4 · transactionExecutionDelegate",
    "layer": "bff",
    "effects": [],
    "path": [
      "authorize",
      "bpm-6097",
      "reject-op"
    ]
  },
  "authV2Op5": {
    "group": "authorize-api",
    "title": "V2 執行交易退回操作",
    "tech": "OP5 · transactionExecutionDelegate",
    "layer": "bff",
    "effects": [],
    "path": [
      "authorize",
      "bpm-6097",
      "sendback-op"
    ]
  },
  "authV2Auth1": {
    "group": "authorize-api",
    "title": "V2 保存本次核決結果",
    "tech": "BOA_AUTH_008_1",
    "layer": "bff",
    "effects": [],
    "path": [
      "authorize",
      "bpm-6097",
      "partial-auth008-1"
    ]
  },
  "authV2Auth2": {
    "group": "authorize-api",
    "title": "V2 最終核准核決服務",
    "tech": "BOA_AUTH_008_2",
    "layer": "bff",
    "effects": [],
    "path": [
      "authorize",
      "bpm-6097",
      "auth008-2"
    ]
  },
  "authV2Exception": {
    "group": "authorize-api",
    "title": "V2 檢查業務例外",
    "tech": "BOA_AUTH_003",
    "layer": "bff",
    "effects": [],
    "path": [
      "authorize",
      "bpm-6097",
      "auth003"
    ]
  },
  "authV2ExceptionAuth": {
    "group": "authorize-api",
    "title": "V2 建立例外核決工作",
    "tech": "BOA_AUTH_009",
    "layer": "bff",
    "effects": [],
    "path": [
      "authorize",
      "bpm-6097",
      "exception-auth"
    ]
  },
  "authV2ExceptionEJ": {
    "group": "authorize-api",
    "title": "V2 更新例外交易狀態",
    "tech": "BOA_EJ_007",
    "layer": "bff",
    "effects": [],
    "path": [
      "authorize",
      "bpm-6097",
      "exception-ej"
    ]
  },
  "authV2NotifyApprovers": {
    "group": "authorize-api",
    "title": "V2 取得待通知核決人",
    "tech": "BAR_USR_017",
    "layer": "bff",
    "effects": [],
    "path": [
      "authorize",
      "bpm-6097",
      "partial-approvers"
    ]
  },
  "authV2NotifyCommon": {
    "group": "authorize-api",
    "title": "V2 通知核決人與 Maker",
    "tech": "BOA_USR_019",
    "layer": "bff",
    "effects": [],
    "path": [
      "authorize",
      "bpm-6097",
      "partial-notify"
    ]
  },
  "authV2NotifyMaker": {
    "group": "authorize-api",
    "title": "V2 通知 Maker 核准",
    "tech": "BOA_USR_020",
    "layer": "bff",
    "effects": [],
    "path": [
      "authorize",
      "bpm-6097",
      "notify-maker"
    ]
  },
  "checker": {
    "group": "checker",
    "title": "Checker 接手交易",
    "tech": "Checker",
    "layer": "business",
    "effects": [],
    "path": [
      "checker"
    ]
  },
  "checkerQueue": {
    "group": "checker",
    "title": "查找待核決工作",
    "tech": "Queue Search · My / Pool",
    "layer": "business",
    "effects": [
      "queue-read"
    ],
    "path": [
      "checker",
      "queue"
    ]
  },
  "checkerView": {
    "group": "checker",
    "title": "檢視核決交易",
    "tech": "BOA_AUTH_004",
    "layer": "business",
    "effects": [],
    "path": [
      "checker",
      "view"
    ]
  },
  "checkerClaim": {
    "group": "checker",
    "title": "認領核決工作",
    "tech": "BOA_AUTH_007 · /authorization/queue/claimOrUnclaim",
    "layer": "business",
    "effects": [
      "queue-assign"
    ],
    "path": [
      "checker",
      "claim"
    ]
  },
  "checkerApprove": {
    "group": "checker",
    "title": "提交核決決定",
    "tech": "POST /transaction/authorize · 6039 / POST /transaction/v2/authorize · 6097",
    "layer": "bff",
    "effects": [],
    "path": [
      "authorize"
    ]
  },
  "approvePrepare": {
    "group": "checker",
    "title": "準備交易模型",
    "tech": "BOA_EJ_006",
    "layer": "bff",
    "effects": [],
    "path": [
      "authorize",
      "bpm-6039",
      "prepare"
    ]
  },
  "approveFetch": {
    "group": "checker",
    "title": "讀取既有 EJ",
    "tech": "BOA_EJ_001",
    "layer": "call",
    "effects": [
      "ej-read"
    ],
    "path": [
      "authorize",
      "bpm-6039",
      "fetch"
    ]
  },
  "approveRekey": {
    "group": "checker",
    "title": "檢查覆核資料",
    "tech": "BOA_REKEY_002",
    "layer": "bff",
    "effects": [],
    "path": [
      "authorize",
      "bpm-6039",
      "rekey"
    ]
  },
  "approveDecide": {
    "group": "checker",
    "title": "識別核決動作",
    "tech": "BOA_EJ_019",
    "layer": "bff",
    "effects": [],
    "path": [
      "authorize",
      "bpm-6039",
      "ej019"
    ]
  },
  "approveCheck": {
    "group": "checker",
    "title": "預判核決要求是否滿足",
    "tech": "BOA_AUTH_010",
    "layer": "call",
    "effects": [],
    "path": [
      "authorize",
      "bpm-6039",
      "completion"
    ]
  },
  "approveCheckFetch": {
    "group": "checker",
    "title": "取得交易與核決上下文",
    "tech": "process_bar_033",
    "layer": "bar",
    "effects": [
      "ej-read"
    ],
    "path": [
      "authorize",
      "bpm-6039",
      "completion",
      "fetch"
    ]
  },
  "approveCheckAllowed": {
    "group": "checker",
    "title": "檢查是否允許核決",
    "tech": "AuthorizationOperationAllowedCheckDecider",
    "layer": "bar",
    "effects": [],
    "path": [
      "authorize",
      "bpm-6039",
      "completion",
      "allowed"
    ]
  },
  "approveRemaining": {
    "group": "checker",
    "title": "計算目前及後續核決要求",
    "tech": "getNextAuthorizerLevels()",
    "layer": "bar",
    "effects": [],
    "path": [
      "authorize",
      "bpm-6039",
      "completion",
      "remaining"
    ]
  },
  "approveCheckResult": {
    "group": "checker",
    "title": "轉換完成預判並選擇後續路徑",
    "tech": "AuthorizationCompletedCheckTransformer · authCompleted → approvalCompleted",
    "layer": "response",
    "effects": [],
    "path": [
      "authorize",
      "bpm-6039",
      "completion",
      "result"
    ]
  },
  "approveFinal": {
    "group": "checker",
    "title": "執行最終核准後續",
    "tech": "approvalCompleted=yes",
    "layer": "bff",
    "effects": [],
    "path": [
      "authorize",
      "bpm-6039",
      "final"
    ]
  },
  "approveOp3": {
    "group": "checker",
    "title": "執行核准業務",
    "tech": "OPType 3",
    "layer": "bff",
    "effects": [],
    "path": [
      "authorize",
      "bpm-6039",
      "final",
      "op3"
    ]
  },
  "approveOp10": {
    "group": "checker",
    "title": "取出核准服務結果",
    "tech": "OPType 10",
    "layer": "bff",
    "effects": [],
    "path": [
      "authorize",
      "bpm-6039",
      "final",
      "op10"
    ]
  },
  "approveSave": {
    "group": "checker",
    "title": "保存流程業務屬性",
    "tech": "BOA_BPM_009 · Save",
    "layer": "call",
    "effects": [
      "form-save",
      "ej-write"
    ],
    "conditional": [
      "ej-write"
    ],
    "path": [
      "authorize",
      "bpm-6039",
      "final",
      "save"
    ]
  },
  "approveBar": {
    "group": "checker",
    "title": "更新核決結果",
    "tech": "BOA_AUTH_008_2",
    "layer": "call",
    "effects": [
      "queue-write",
      "ej-write"
    ],
    "conditional": [
      "queue-write",
      "ej-write"
    ],
    "path": [
      "authorize",
      "bpm-6039",
      "final",
      "bar-authorize"
    ]
  },
  "approveException": {
    "group": "checker",
    "title": "檢查核准業務例外",
    "tech": "BOA_AUTH_003",
    "layer": "bff",
    "effects": [],
    "path": [
      "authorize",
      "bpm-6039",
      "final",
      "auth003"
    ]
  },
  "approveNotify": {
    "group": "checker",
    "title": "送出通知（無例外）",
    "tech": "BOA_USR_020",
    "layer": "bff",
    "effects": [],
    "path": [
      "authorize",
      "bpm-6039",
      "final",
      "notify"
    ]
  },
  "queueStateLifecycle": {
    "group": "checker",
    "title": "ACTION_VAL：核決明細的工作狀態",
    "tech": "HBC_TXN_AUTH_QUEUE_AUTHRZ_DTL.ACTION_VAL"
  },
  "claimBoundary": {
    "group": "checker",
    "title": "Queue Claim／Unclaim 與 Activiti Claim",
    "tech": "AUTHORIZER_ID / ACTION_VAL / ASSIGNEE_ / CLAIM_TIME_ / END_TIME_"
  },
  "root": {
    "group": "entry",
    "title": "BOA_AUTH_002 如何建立 Authorization Queue？",
    "tech": "整體業務流程"
  },
  "bff": {
    "group": "entry",
    "title": "BFF 發出建立核決工作的請求",
    "tech": "BOA_AUTH_002",
    "layer": "call",
    "effects": [],
    "path": [
      "maker-create",
      "bpm-6037",
      "boa-auth-002"
    ]
  },
  "rest": {
    "group": "entry",
    "title": "呼叫 BAR REST API",
    "tech": "POST /authorization/insertIntoAuthQueue"
  },
  "process": {
    "group": "entry",
    "title": "BAR 取得交易資料並準備參數",
    "tech": "process_BAR_011"
  },
  "fetch": {
    "group": "entry",
    "title": "取得交易資料",
    "tech": "FetchTransactionDetails",
    "layer": "bar",
    "effects": [
      "ej-read"
    ],
    "path": [
      "maker-create",
      "bpm-6037",
      "boa-auth-002",
      "fetch"
    ]
  },
  "identify": {
    "group": "entry",
    "title": "定位要處理的交易",
    "tech": "Transaction ID / EJ"
  },
  "txnData": {
    "group": "entry",
    "title": "取得交易條件",
    "tech": "Electronic Journal / Transaction Details"
  },
  "prepare": {
    "group": "entry",
    "title": "準備建立核決工作的輸入資料",
    "tech": "ExceptionInsertionRestPrepareInput",
    "layer": "bar",
    "effects": [],
    "path": [
      "maker-create",
      "bpm-6037",
      "boa-auth-002",
      "prepare"
    ]
  },
  "transactionRcm": {
    "group": "entry",
    "title": "整理交易基本資料",
    "tech": "TransactionDetailRcm"
  },
  "exceptions": {
    "group": "entry",
    "title": "整理需要核決的項目",
    "tech": "Exception Details"
  },
  "context": {
    "group": "entry",
    "title": "整理使用者與核決上下文",
    "tech": "User / Unit / Authorizer"
  },
  "workflow": {
    "group": "entry",
    "title": "組成服務輸入",
    "tech": "WorkflowInsertionRqRcm"
  },
  "initLimit": {
    "group": "gateway-v4",
    "title": "Initialize · 查核交易限額",
    "tech": "BOA_EJ_004",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-create",
      "bpm-6037",
      "limit"
    ]
  },
  "initLimitGate": {
    "group": "gateway-v4",
    "title": "交易限額是否允許？",
    "tech": "inLimit",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-create",
      "bpm-6037",
      "limit-gate"
    ]
  },
  "initLimitEnd": {
    "group": "gateway-v4",
    "title": "Initialize · 限額未通過出口",
    "tech": "BFF End Event",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-create",
      "bpm-6037",
      "limit-end"
    ]
  },
  "initNavigate": {
    "group": "gateway-v4",
    "title": "Initialize · 非選單導航",
    "tech": "BOA_BPM_008",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-create",
      "bpm-6037",
      "navigate-existing"
    ]
  },
  "initNavigateEnd": {
    "group": "gateway-v4",
    "title": "Initialize · 導航出口",
    "tech": "BFF End Event",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-create",
      "bpm-6037",
      "navigate-end"
    ]
  },
  "initAuthGate": {
    "group": "gateway-v4",
    "title": "Initialize · 是否需要核決？",
    "tech": "authorizationRequired",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-create",
      "bpm-6037",
      "auth-gate"
    ]
  },
  "initDirectEnd": {
    "group": "gateway-v4",
    "title": "Initialize · 免核決直接處理出口",
    "tech": "BFF End Event",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-create",
      "bpm-6037",
      "direct-end"
    ]
  },
  "initQueueEnd": {
    "group": "gateway-v4",
    "title": "Initialize · 核決工作出口",
    "tech": "BFF End Event",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-create",
      "bpm-6037",
      "queue-end"
    ]
  },
  "initExceptionEJ": {
    "group": "gateway-v4",
    "title": "Initialize · 保存業務例外",
    "tech": "BOA_EJ_023",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-create",
      "bpm-6037",
      "exception-ej"
    ]
  },
  "initDirectCheck": {
    "group": "gateway-v4",
    "title": "Initialize · Create 例外檢查",
    "tech": "BOA_AUTH_003",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-create",
      "bpm-6037",
      "no-auth003"
    ]
  },
  "initDirectCheck2": {
    "group": "gateway-v4",
    "title": "Initialize · Approval 例外檢查",
    "tech": "BOA_AUTH_003_1",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-create",
      "bpm-6037",
      "no-auth003-1"
    ]
  },
  "initQueueCheck": {
    "group": "gateway-v4",
    "title": "Initialize · 需核決 Create 例外檢查",
    "tech": "BOA_AUTH_003_02",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-create",
      "bpm-6037",
      "auth003"
    ]
  },
  "initExGate": {
    "group": "gateway-v4",
    "title": "Initialize · 業務例外條件",
    "tech": "exceptionRaised",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-create",
      "bpm-6037",
      "no-create-gate"
    ]
  },
  "initSendBackGate": {
    "group": "gateway-v4",
    "title": "Initialize · 是否退回重送？",
    "tech": "sendBackAction",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-create",
      "bpm-6037",
      "sendback-gate"
    ]
  },
  "confirmExceptionEJ": {
    "group": "gateway-v4",
    "title": "Confirm · 保存業務例外",
    "tech": "BOA_EJ_023",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-submit",
      "bpm-6038",
      "exception-ej"
    ]
  },
  "confirmExceptionEnd": {
    "group": "gateway-v4",
    "title": "Confirm · 業務例外出口",
    "tech": "BFF End Event",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-submit",
      "bpm-6038",
      "exception-end"
    ]
  },
  "confirmExistingException": {
    "group": "gateway-v4",
    "title": "Confirm · 既有例外條件",
    "tech": "sendBackAction=no && exceptionRaised=yes",
    "layer": "bff",
    "effects": []
  },
  "initDirectOp1": {
    "group": "gateway-v4",
    "title": "Initialize · 免核決 Create",
    "tech": "opType1 · OP1",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-create",
      "bpm-6037",
      "no-op1"
    ]
  },
  "initDirectOp3": {
    "group": "gateway-v4",
    "title": "Initialize · 免核決 Approval",
    "tech": "opType3 · OP3",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-create",
      "bpm-6037",
      "no-op3"
    ]
  },
  "initQueueOp1": {
    "group": "gateway-v4",
    "title": "Initialize · 需核決 Create",
    "tech": "boa_opType1 · OP1",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-create",
      "bpm-6037",
      "op1"
    ]
  },
  "initQueueOp6": {
    "group": "gateway-v4",
    "title": "Initialize · 需核決退回更新",
    "tech": "boa_opType6 · OP6",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-create",
      "bpm-6037",
      "put"
    ]
  },
  "initResolveSendBack": {
    "group": "gateway-v4",
    "title": "Initialize · 解析退回條件",
    "tech": "BOA_EJ_020",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-create",
      "bpm-6037",
      "ej20"
    ]
  },
  "v3TransactionMappings": {
    "group": "layered-v3",
    "title": "交易情境 · 六個 URI Mapping 快照",
    "tech": "BOA_URI_TXN_BPM_PROCESS_MPNG",
    "system": "bff"
  },
  "makerLifecycle": {
    "group": "lifecycle",
    "title": "Maker 建立交易",
    "tech": "Initialize / Navigate / Summary",
    "layer": "business",
    "effects": [],
    "path": [
      "maker-create"
    ]
  },
  "makerInitialize": {
    "group": "lifecycle",
    "title": "初始化交易與流程",
    "tech": "Initialize · process_bar_016",
    "layer": "business",
    "effects": []
  },
  "makerForm": {
    "group": "lifecycle",
    "title": "填寫與保存交易資料",
    "tech": "captureForm · Save / Navigate",
    "layer": "business",
    "effects": [],
    "path": [
      "maker-create",
      "form"
    ]
  },
  "makerSummary": {
    "group": "lifecycle",
    "title": "進入交易確認",
    "tech": "Navigate · summary",
    "layer": "business",
    "effects": [],
    "path": [
      "maker-create",
      "summary"
    ]
  },
  "lifecycleReview": {
    "group": "lifecycle",
    "title": "觀察交易與流程結果",
    "tech": "Queue / EJ / User BPM"
  },
  "architectureRoles": {
    "group": "lifecycle",
    "title": "Authorization Matrix 與 User BPM 如何協作？",
    "tech": "Authorization Matrix / Authorization Queue / Electronic Journal / User BPM"
  },
  "fourEye": {
    "group": "lifecycle",
    "title": "4-Eye 與 N-Step 的差異",
    "tech": "4-Eye / N-Eye / N-Step"
  },
  "makerApi6037": {
    "group": "maker-api",
    "title": "POST /transaction/initialize",
    "tech": "URI_ID=6037 · OP2",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-create",
      "api-6037"
    ]
  },
  "makerMapping6037": {
    "group": "maker-api",
    "title": "6037 / OP2 · 查找 URI Mapping",
    "tech": "BOA_URI_TXN_BPM_PROCESS_MPNG",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-create",
      "mapping-6037"
    ]
  },
  "makerBpm6037": {
    "group": "maker-api",
    "title": "載入 Initialize V1",
    "tech": "BOA_UTLC_SRVC_PRCSS_001 · v148",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-create",
      "bpm-6037"
    ]
  },
  "makerApi100000": {
    "group": "maker-api",
    "title": "POST /transaction/v2/initialize",
    "tech": "URI_ID=100000 · OP2",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-create",
      "api-100000"
    ]
  },
  "makerMapping100000": {
    "group": "maker-api",
    "title": "100000 / OP2 · 查找 URI Mapping",
    "tech": "BOA_URI_TXN_BPM_PROCESS_MPNG",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-create",
      "mapping-100000"
    ]
  },
  "makerBpm100000": {
    "group": "maker-api",
    "title": "載入 Initialize V2",
    "tech": "BOA_UTLC_SRVC_PRCSS_001_V2 · v136",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-create",
      "bpm-100000"
    ]
  },
  "makerApi6038": {
    "group": "maker-api",
    "title": "POST /transaction/confirm",
    "tech": "URI_ID=6038 · OP2",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-submit",
      "api-6038"
    ]
  },
  "makerMapping6038": {
    "group": "maker-api",
    "title": "6038 / OP2 · 查找 URI Mapping",
    "tech": "BOA_URI_TXN_BPM_PROCESS_MPNG",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-submit",
      "mapping-6038"
    ]
  },
  "makerBpm6038": {
    "group": "maker-api",
    "title": "載入 Confirm（OP2）",
    "tech": "BOA_UTLC_SRVC_PRCSS_002 · v186",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-submit",
      "bpm-6038"
    ]
  },
  "makerApi100030": {
    "group": "maker-api",
    "title": "POST /orch_api/transaction/save-confirm",
    "tech": "URI_ID=100030 · OP2",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-submit",
      "api-100030"
    ]
  },
  "makerMapping100030": {
    "group": "maker-api",
    "title": "100030 / OP2 · 查找 URI Mapping",
    "tech": "BOA_URI_TXN_BPM_PROCESS_MPNG",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-submit",
      "mapping-100030"
    ]
  },
  "makerBpm100030": {
    "group": "maker-api",
    "title": "載入 SaveAndConfirmProcess",
    "tech": "SaveAndConfirmProcess · v108",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-submit",
      "bpm-100030"
    ]
  },
  "initPrepare": {
    "group": "maker-api",
    "title": "Initialize · 準備交易模型",
    "tech": "BOA_EJ_006",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-create",
      "bpm-6037",
      "prepare"
    ]
  },
  "initType": {
    "group": "maker-api",
    "title": "Initialize · 解析交易類型",
    "tech": "BOA_EJ_002",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-create",
      "bpm-6037",
      "type"
    ]
  },
  "initFinancial": {
    "group": "maker-api",
    "title": "是否為金融交易？",
    "tech": "financial",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-create",
      "bpm-6037",
      "financial"
    ]
  },
  "initNeed": {
    "group": "maker-api",
    "title": "Initialize · 判斷核決需求",
    "tech": "BOA_AUTH_001 · Action 6126 → process_bar_023",
    "layer": "call",
    "effects": [],
    "path": [
      "maker-create",
      "bpm-6037",
      "need"
    ]
  },
  "initMenu": {
    "group": "maker-api",
    "title": "Initialize · 解析選單初始化",
    "tech": "BOA_EJ_003",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-create",
      "bpm-6037",
      "menu"
    ]
  },
  "initMenuGate": {
    "group": "maker-api",
    "title": "是否從選單初始化？",
    "tech": "menuInitiation",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-create",
      "bpm-6037",
      "menu-gate"
    ]
  },
  "initSend": {
    "group": "maker-api",
    "title": "V2 · 退回初始化 Resolver",
    "tech": "BOA_SENBACK_INIT",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-create",
      "bpm-100000",
      "send-init"
    ]
  },
  "initSendGate": {
    "group": "maker-api",
    "title": "是否已退回初始化？",
    "tech": "sendIntiated",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-create",
      "bpm-100000",
      "send-init-gate"
    ]
  },
  "initPreOp": {
    "group": "maker-api",
    "title": "V2 · 前置交易業務分派",
    "tech": "OP1 · 100000 / TXN_CODE / OP1",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-create",
      "bpm-100000",
      "pre-op1"
    ]
  },
  "initBar": {
    "group": "maker-api",
    "title": "Initialize · 建立 User BPM 交易流程",
    "tech": "BOA_BPM_007 · BAR Action 6097 → process_bar_016",
    "layer": "call",
    "effects": [],
    "path": [
      "maker-create",
      "bpm-6037",
      "initialize"
    ]
  },
  "initScreen": {
    "group": "maker-api",
    "title": "V1 · 解析是否需要確認畫面",
    "tech": "BOA_EJ_021",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-create",
      "bpm-6037",
      "screen"
    ]
  },
  "initScreenV2": {
    "group": "maker-api",
    "title": "V2 · 解析是否需要確認畫面",
    "tech": "BOA_EJ_021_v2",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-create",
      "bpm-100000",
      "screen"
    ]
  },
  "initConfirmGate": {
    "group": "maker-api",
    "title": "是否需要確認畫面？",
    "tech": "confirmRequired",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-create",
      "bpm-6037",
      "confirm-gate"
    ]
  },
  "initEnd": {
    "group": "maker-api",
    "title": "Initialize · BFF End",
    "tech": "BFF End Event",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-create",
      "bpm-6037",
      "end"
    ]
  },
  "confirmPrepare": {
    "group": "maker-api",
    "title": "Confirm · 準備交易模型",
    "tech": "BOA_EJ_006",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-submit",
      "bpm-6038",
      "prepare"
    ]
  },
  "confirmFetch": {
    "group": "maker-api",
    "title": "Confirm · 取得 EJ",
    "tech": "BOA_EJ_001 · Action 6115 → EJ7000",
    "layer": "call",
    "effects": [],
    "path": [
      "maker-submit",
      "bpm-6038",
      "fetch"
    ]
  },
  "confirmRules": {
    "group": "maker-api",
    "title": "Confirm · 解析業務規則評估條件",
    "tech": "BOA_EJ_025",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-submit",
      "bpm-6038",
      "rules"
    ]
  },
  "confirmRulesGate": {
    "group": "maker-api",
    "title": "前置業務例外判斷",
    "tech": "exceptionRaised",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-submit",
      "bpm-6038",
      "rules-gate"
    ]
  },
  "confirmAuthGate": {
    "group": "maker-api",
    "title": "是否需要核決？",
    "tech": "authorizationRequired · YES / NO",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-submit",
      "bpm-6038",
      "auth-gate"
    ]
  },
  "confirmSendGate": {
    "group": "maker-api",
    "title": "Confirm · 選擇送審路徑",
    "tech": "sendBackAction",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-submit",
      "bpm-6038",
      "sendback-gate"
    ]
  },
  "confirmCreateOp": {
    "group": "maker-api",
    "title": "Confirm · 新交易 Create 分派",
    "tech": "OP1 · transactionExecutionDelegate",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-submit",
      "bpm-6038",
      "op1"
    ]
  },
  "confirmCheckException": {
    "group": "maker-api",
    "title": "Confirm · 檢查 Create 業務例外",
    "tech": "BOA_AUTH_003",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-submit",
      "bpm-6038",
      "auth003"
    ]
  },
  "confirmExceptionGate": {
    "group": "maker-api",
    "title": "需核決 Create 有例外？",
    "tech": "exceptionRaised",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-submit",
      "bpm-6038",
      "exception-gate"
    ]
  },
  "confirmNotifyList": {
    "group": "maker-api",
    "title": "Confirm · 取得通知核決人",
    "tech": "BAR_USR_017",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-create",
      "bpm-6037",
      "notify-list"
    ]
  },
  "confirmNotify": {
    "group": "maker-api",
    "title": "Confirm · 通知核決人",
    "tech": "BOA_USR_018",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-create",
      "bpm-6037",
      "notify"
    ]
  },
  "confirmEnd": {
    "group": "maker-api",
    "title": "Confirm · BFF End",
    "tech": "BFF End Event",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-submit",
      "bpm-6038",
      "end"
    ]
  },
  "confirmOtherBranches": {
    "group": "maker-api",
    "title": "Confirm v186 · 其他分支與來源",
    "tech": "BOA_UTLC_SRVC_PRCSS_002 · v186",
    "layer": "bff",
    "effects": []
  },
  "confirmRuleOp": {
    "group": "maker-api",
    "title": "Confirm · 執行業務規則評估",
    "tech": "OP8 · transactionExecutionDelegate",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-submit",
      "bpm-6038",
      "op8"
    ]
  },
  "confirmBizCheck": {
    "group": "maker-api",
    "title": "Confirm · 檢查業務規則例外",
    "tech": "BOA_EJ_026",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-submit",
      "bpm-6038",
      "ej026"
    ]
  },
  "confirmBizGate": {
    "group": "maker-api",
    "title": "規則評估有例外？",
    "tech": "bizExceptionRaised",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-submit",
      "bpm-6038",
      "biz-gate"
    ]
  },
  "initializeV1Full": {
    "group": "maker-api",
    "title": "Initialize V1 · 完整 BPMN 證據",
    "tech": "BOA_UTLC_SRVC_PRCSS_001 · v148",
    "system": "bff"
  },
  "saveConfirmWrapper": {
    "group": "maker-api",
    "title": "SaveAndConfirmProcess · 完整外層 BPMN",
    "tech": "SaveAndConfirmProcess · v108 · 2955977",
    "layer": "bff",
    "effects": []
  },
  "saveConfirmSave": {
    "group": "maker-api",
    "title": "Save and Confirm · 先保存",
    "tech": "BOA_BPM_009 · Action 6101 → process_bar_020",
    "layer": "call",
    "effects": [],
    "path": [
      "maker-submit",
      "bpm-100030",
      "save"
    ]
  },
  "saveConfirmOp10": {
    "group": "maker-api",
    "title": "Save and Confirm · 呼叫共用 Confirm",
    "tech": "boa_txn_confirm · BusinessProcessor OP10",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-submit",
      "bpm-100030",
      "op10"
    ]
  },
  "saveConfirmInner": {
    "group": "maker-api",
    "title": "載入共用 Confirm v186",
    "tech": "BOA_UTLC_SRVC_PRCSS_002 · v186",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-submit",
      "bpm-100030",
      "confirm-bpm"
    ]
  },
  "saveConfirmEnd": {
    "group": "maker-api",
    "title": "SaveAndConfirmProcess · 外層 End",
    "tech": "BFF End Event · SaveAndConfirmProcess",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-submit",
      "bpm-100030",
      "end"
    ]
  },
  "saveConfirmMappingInventory": {
    "group": "maker-api",
    "title": "100030 · 全部交易與 Operation Mapping",
    "tech": "BOA_URI_TXN_BPM_PROCESS_MPNG",
    "layer": "bff",
    "effects": []
  },
  "confirmOracleFull": {
    "group": "maker-api",
    "title": "Confirm v186 · Oracle 完整 BPMN",
    "tech": "BOA_UTLC_SRVC_PRCSS_002 · v186 · 2965037",
    "layer": "bff",
    "effects": []
  },
  "saveConfirmSkipRules": {
    "group": "maker-api",
    "title": "100030 · 前置業務例外判斷",
    "tech": "exceptionRaised",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-submit",
      "bpm-100030",
      "confirm-bpm",
      "rules-gate"
    ]
  },
  "saveConfirmSendGate": {
    "group": "maker-api",
    "title": "100030 · 退回與例外條件",
    "tech": "sendBackAction / exceptionRaised",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-submit",
      "bpm-100030",
      "confirm-bpm",
      "sendback-gate"
    ]
  },
  "confirmNoCreate": {
    "group": "maker-api",
    "title": "免核決 · 執行 Create",
    "tech": "OP1 · transactionExecutionDelegate",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-submit",
      "bpm-6038",
      "no-op1"
    ]
  },
  "confirmNoCheck": {
    "group": "maker-api",
    "title": "免核決 · Create 例外檢查",
    "tech": "BOA_AUTH_003",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-submit",
      "bpm-6038",
      "no-auth003"
    ]
  },
  "confirmNoFirstGate": {
    "group": "maker-api",
    "title": "免核決 Create 有例外？",
    "tech": "exceptionRaised",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-submit",
      "bpm-6038",
      "no-create-gate"
    ]
  },
  "confirmNoApproval": {
    "group": "maker-api",
    "title": "免核決 · 執行 Approval",
    "tech": "OP3 · transactionExecutionDelegate",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-submit",
      "bpm-6038",
      "no-op3"
    ]
  },
  "confirmNoCheck2": {
    "group": "maker-api",
    "title": "免核決 · Approval 例外檢查",
    "tech": "BOA_AUTH_003_1",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-submit",
      "bpm-6038",
      "no-auth003-1"
    ]
  },
  "confirmNoSecondGate": {
    "group": "maker-api",
    "title": "免核決 Approval 有例外？",
    "tech": "exceptionRaised",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-submit",
      "bpm-6038",
      "no-approval-gate"
    ]
  },
  "convert": {
    "group": "persistence",
    "title": "將核決要求轉換成交易核決工作",
    "tech": "AuthorizationQueueCreationTasklet"
  },
  "group": {
    "group": "persistence",
    "title": "依 Path 分組",
    "tech": "groupApproversByMatrixPathId()",
    "layer": "bar",
    "effects": [],
    "path": [
      "maker-create",
      "bpm-6037",
      "boa-auth-002",
      "authwf2010",
      "group"
    ]
  },
  "pathLoop": {
    "group": "persistence",
    "title": "針對每個回傳 Path 建立核決工作",
    "tech": "Per Path · 迴圈",
    "layer": "bar",
    "effects": [],
    "path": [
      "maker-create",
      "bpm-6037",
      "boa-auth-002",
      "authwf2010",
      "pathLoop"
    ]
  },
  "masterBuild": {
    "group": "persistence",
    "title": "建立核決工作主紀錄",
    "tech": "buildHbcTxnAuthQueueDtl()",
    "layer": "bar",
    "effects": [],
    "path": [
      "maker-create",
      "bpm-6037",
      "boa-auth-002",
      "authwf2010",
      "pathLoop",
      "masterBuild"
    ]
  },
  "masterSeq": {
    "group": "persistence",
    "title": "取得新的 Queue ID",
    "tech": "HBC_TXN_AUTH_QUEUE_DTL_SEQ",
    "system": "oracle"
  },
  "masterSave": {
    "group": "persistence",
    "title": "保存核決工作主紀錄",
    "tech": "Queue Master persistence · offset 331",
    "layer": "bar",
    "effects": [
      "queue-write"
    ],
    "path": [
      "maker-create",
      "bpm-6037",
      "boa-auth-002",
      "authwf2010",
      "pathLoop",
      "masterSave"
    ]
  },
  "masterRow": {
    "group": "persistence",
    "title": "查看已保存的 Master 欄位",
    "tech": "HBC_TXN_AUTH_QUEUE_DTL",
    "system": "oracle"
  },
  "detailBuild": {
    "group": "persistence",
    "title": "建立具體核決明細",
    "tech": "insertAuthorizersFromTransactionAuthMatrix()",
    "layer": "bar",
    "effects": [],
    "path": [
      "maker-create",
      "bpm-6037",
      "boa-auth-002",
      "authwf2010",
      "pathLoop",
      "detailBuild"
    ]
  },
  "stageInfo": {
    "group": "persistence",
    "title": "取得階段的核決條件",
    "tech": "Approver / stageInfoMap",
    "layer": "bar",
    "effects": [],
    "path": [
      "maker-create",
      "bpm-6037",
      "boa-auth-002",
      "authwf2010",
      "pathLoop",
      "detailBuild",
      "stageInfo"
    ]
  },
  "detailSave": {
    "group": "persistence",
    "title": "保存核決明細",
    "tech": "saveHbcTxnAuthQueueAuthrzDtl()",
    "layer": "bar",
    "effects": [
      "queue-write"
    ],
    "path": [
      "maker-create",
      "bpm-6037",
      "boa-auth-002",
      "authwf2010",
      "pathLoop",
      "detailBuild",
      "detailSave"
    ]
  },
  "detailSeq": {
    "group": "persistence",
    "title": "取得新的明細 ID",
    "tech": "HBC_AUTH_QUEUE_AUTHRZ_DTL_SEQ",
    "system": "oracle"
  },
  "action": {
    "group": "persistence",
    "title": "決定初始核決狀態",
    "tech": "ACTION_VAL"
  },
  "detailRow": {
    "group": "persistence",
    "title": "查看 Detail 資料欄位",
    "tech": "HBC_TXN_AUTH_QUEUE_AUTHRZ_DTL",
    "system": "oracle"
  },
  "confirm": {
    "group": "references",
    "title": "定位 Confirm 中的 AUTH002",
    "tech": "BFF Confirm v186",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-submit"
    ]
  },
  "need": {
    "group": "references",
    "title": "判斷是否需要核決",
    "tech": "BOA_AUTH_001",
    "layer": "call",
    "effects": [],
    "path": [
      "maker-submit",
      "bpm-6038",
      "need"
    ]
  },
  "ej20": {
    "group": "references",
    "title": "取得相關交易資訊",
    "tech": "BOA_EJ_020",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-submit",
      "bpm-6038",
      "ej20"
    ]
  },
  "put": {
    "group": "references",
    "title": "執行交易處理",
    "tech": "OPType 6 / Put",
    "layer": "bff",
    "effects": [],
    "path": [
      "maker-submit",
      "bpm-6038",
      "put"
    ]
  },
  "persist": {
    "group": "references",
    "title": "將核決工作保存至 Oracle",
    "tech": "Queue Master + Authorizer Detail"
  },
  "join": {
    "group": "references",
    "title": "如何把 Master 與 Detail 對上？",
    "tech": "三欄關聯 / Oracle SELECT"
  },
  "navigate": {
    "group": "references",
    "title": "後續導航至等待核決",
    "tech": "BOA_BPM_008 · Navigate",
    "layer": "call",
    "effects": [
      "bpm-advance",
      "ej-write"
    ],
    "path": [
      "maker-submit",
      "bpm-6038",
      "boa-bpm-008"
    ]
  },
  "evidence": {
    "group": "references",
    "title": "真實 DEV：同一交易三輪核決",
    "tech": "Transaction 2144"
  },
  "rejectFetch": {
    "group": "reject",
    "title": "取得原交易資料",
    "tech": "Stack 3 · FetchTransactionDetails",
    "layer": "bar",
    "effects": [
      "ej-read"
    ],
    "path": [
      "authorize",
      "bpm-6039",
      "reject",
      "bar-authorize",
      "fetch"
    ]
  },
  "rejectAllowed": {
    "group": "reject",
    "title": "檢查交易是否允許拒絕",
    "tech": "Stack 3 · authorization operation gate",
    "layer": "bar",
    "effects": [],
    "path": [
      "authorize",
      "bpm-6039",
      "reject",
      "bar-authorize",
      "allowed"
    ]
  },
  "rejectQueueUpdate": {
    "group": "reject",
    "title": "保存拒絕核決結果",
    "tech": "AuthorizationQueueUpdationService · updateAuthQueue",
    "layer": "bar",
    "effects": [
      "queue-write"
    ],
    "conditional": [
      "queue-write"
    ],
    "path": [
      "authorize",
      "bpm-6039",
      "reject",
      "bar-authorize",
      "queue-update"
    ]
  },
  "rejectPost": {
    "group": "reject",
    "title": "依條件處理拒絕後續",
    "tech": "Common Stack 3 · flow_5.0–5.2",
    "layer": "bar",
    "effects": [],
    "path": [
      "authorize",
      "bpm-6039",
      "reject",
      "bar-authorize",
      "post"
    ]
  },
  "rejectSkipBpm": {
    "group": "reject",
    "title": "REST 配置略過 Task 相關操作",
    "tech": "BusinessArchRestFlowSkip · isFromRest · skipBpm",
    "layer": "bar",
    "effects": [],
    "path": [
      "authorize",
      "bpm-6039",
      "reject",
      "bar-authorize",
      "post",
      "skip-bpm"
    ]
  },
  "rejectEJUpdate": {
    "group": "reject",
    "title": "更新拒絕後的 EJ 業務狀態",
    "tech": "flow_5.2 · UpdateTxnStatusFromAuthStackPrepare · UpdateTransactionDetails",
    "layer": "bar",
    "effects": [
      "ej-write"
    ],
    "conditional": [
      "ej-write"
    ],
    "path": [
      "authorize",
      "bpm-6039",
      "reject",
      "bar-authorize",
      "post",
      "ej-update"
    ]
  },
  "rejectBpmBoundary": {
    "group": "reject",
    "title": "拒絕交易不等於結束 User BPM",
    "tech": "User BPM v146 · Task Complete · Stack 3 skipBpm"
  },
  "reject2686": {
    "group": "reject",
    "title": "Transaction 2686：拒絕後 Task 仍 Open",
    "tech": "DEV 2686 · HBC_TXN_DTL / HBC_TXN_AUTH_QUEUE_AUTHRZ_DTL / BOA_ACT_HI_TASKINST"
  },
  "rejectCompare": {
    "group": "reject",
    "title": "比較三種核決決定的結果",
    "tech": "BFF v187 · User BPM v146 · Queue / EJ"
  },
  "request": {
    "group": "requirements",
    "title": "組成初始查詢條件",
    "tech": "ApproverRequestMessage",
    "layer": "bar",
    "effects": [],
    "path": [
      "maker-create",
      "bpm-6037",
      "boa-auth-002",
      "authwf2010",
      "query",
      "request"
    ]
  },
  "ums": {
    "group": "requirements",
    "title": "向 UMS 查詢這筆交易的核決要求",
    "tech": "fetchInitAuthorizersFromAuthMatrix()",
    "layer": "bar",
    "effects": [],
    "path": [
      "maker-create",
      "bpm-6037",
      "boa-auth-002",
      "authwf2010",
      "query",
      "ums"
    ]
  },
  "dispatch": {
    "group": "requirements",
    "title": "執行 UMS 初始資格查詢",
    "tech": "UmsService / getInitialAuthorizers()",
    "system": "shared"
  },
  "slab": {
    "group": "requirements",
    "title": "找出適用的 Matrix",
    "tech": "PRD_TXN_AUTH_SLAB_DEFN",
    "system": "oracle"
  },
  "matrix": {
    "group": "requirements",
    "title": "讀取核決規則",
    "tech": "PRD_TXN_AUTH_MATRIX",
    "system": "oracle"
  },
  "response": {
    "group": "requirements",
    "title": "回傳初始核決要求",
    "tech": "nextApproversList / stageInfoMap"
  },
  "initialQuery": {
    "group": "requirements",
    "title": "查詢核決要求",
    "tech": "BB_0001 · UMS",
    "layer": "bar",
    "effects": [],
    "path": [
      "maker-create",
      "bpm-6037",
      "boa-auth-002",
      "authwf2010",
      "query"
    ]
  },
  "approvePartial": {
    "group": "routing",
    "title": "保存本次核決，等待後續核決要求",
    "tech": "approvalCompleted=no",
    "layer": "bff",
    "effects": [],
    "path": [
      "authorize",
      "bpm-6039",
      "partial"
    ]
  },
  "sendBackRoute": {
    "group": "routing",
    "title": "執行退回相關處理",
    "tech": "authorizerAction=sendBack",
    "layer": "bff",
    "effects": [],
    "path": [
      "authorize",
      "bpm-6039",
      "sendback"
    ]
  },
  "rejectRoute": {
    "group": "routing",
    "title": "執行拒絕相關處理",
    "tech": "authorizerAction=reject",
    "layer": "bff",
    "effects": [],
    "path": [
      "authorize",
      "bpm-6039",
      "reject"
    ]
  },
  "sendBackOp": {
    "group": "routing",
    "title": "執行交易專屬退回操作",
    "tech": "OPType 5",
    "layer": "bff",
    "effects": [],
    "path": [
      "authorize",
      "bpm-6039",
      "sendback",
      "op5"
    ]
  },
  "rejectOp": {
    "group": "routing",
    "title": "執行交易專屬拒絕操作",
    "tech": "OPType 4",
    "layer": "bff",
    "effects": [],
    "path": [
      "authorize",
      "bpm-6039",
      "reject",
      "op4"
    ]
  },
  "authorizePartial": {
    "group": "routing",
    "title": "處理本次核決結果",
    "tech": "BOA_AUTH_008_1",
    "layer": "call",
    "effects": [
      "queue-write",
      "ej-write"
    ],
    "conditional": [
      "queue-write",
      "ej-write"
    ],
    "path": [
      "authorize",
      "bpm-6039",
      "partial",
      "bar-authorize"
    ]
  },
  "authorizeSendBack": {
    "group": "routing",
    "title": "處理退回核決結果",
    "tech": "BOA_AUTH_008_1",
    "layer": "call",
    "effects": [
      "queue-write",
      "ej-write"
    ],
    "conditional": [
      "queue-write",
      "ej-write"
    ],
    "path": [
      "authorize",
      "bpm-6039",
      "sendback",
      "bar-authorize"
    ]
  },
  "authorizeReject": {
    "group": "routing",
    "title": "處理拒絕核決結果",
    "tech": "BOA_AUTH_008_1 · POST /authorization/authorize · Stack 3",
    "layer": "call",
    "effects": [
      "queue-write",
      "ej-write"
    ],
    "conditional": [
      "queue-write",
      "ej-write"
    ],
    "path": [
      "authorize",
      "bpm-6039",
      "reject",
      "bar-authorize"
    ]
  },
  "sendBackNavigate": {
    "group": "routing",
    "title": "將流程交還 Maker",
    "tech": "BOA_BPM_008 · POST /bpm/process/navigate · process_bar_018",
    "layer": "call",
    "effects": [
      "bpm-advance"
    ],
    "conditional": [
      "bpm-advance"
    ],
    "path": [
      "authorize",
      "bpm-6039",
      "sendback",
      "navigate"
    ]
  },
  "notifyNonSendBack": {
    "group": "routing",
    "title": "執行非退回後續處理",
    "tech": "BAR_USR_017",
    "layer": "bff",
    "effects": [],
    "path": [
      "authorize",
      "bpm-6039",
      "partial",
      "followup"
    ]
  },
  "notifyCommon": {
    "group": "routing",
    "title": "執行後續通知並結束本次編排",
    "tech": "BOA_USR_019",
    "layer": "bff",
    "effects": [],
    "path": [
      "authorize",
      "bpm-6039",
      "partial",
      "notify"
    ]
  },
  "sendBackFindTask": {
    "group": "sendback",
    "title": "定位目前待核決工作",
    "tech": "WFMSRV0023 · process_bar_018",
    "layer": "bar",
    "effects": [],
    "path": [
      "authorize",
      "bpm-6039",
      "sendback",
      "navigate",
      "find-task"
    ]
  },
  "sendBackVariables": {
    "group": "sendback",
    "title": "準備退回導航參數",
    "tech": "DefaultBarBpmRqTransform · WFMSRV0027",
    "layer": "bar",
    "effects": [],
    "path": [
      "authorize",
      "bpm-6039",
      "sendback",
      "navigate",
      "variables"
    ]
  },
  "sendBackComplete": {
    "group": "sendback",
    "title": "完成舊 authorization Task",
    "tech": "WFMSRV0022 · ChannelsBpmManager.claimCompleteAndFindNext",
    "layer": "bar",
    "effects": [
      "bpm-advance"
    ],
    "conditional": [
      "bpm-advance"
    ],
    "path": [
      "authorize",
      "bpm-6039",
      "sendback",
      "navigate",
      "complete"
    ]
  },
  "sendBackDestination": {
    "group": "sendback",
    "title": "選擇退回的 Maker 工作點",
    "tech": "User BPM v146 · menuInitiation gateway",
    "layer": "bar",
    "effects": [],
    "system": "activiti",
    "path": [
      "authorize",
      "bpm-6039",
      "sendback",
      "navigate",
      "destination"
    ]
  },
  "sendBackCapture": {
    "group": "sendback",
    "title": "建立新的 captureForm 工作",
    "tech": "captureForm User Task",
    "layer": "bar",
    "effects": [],
    "system": "activiti",
    "path": [
      "authorize",
      "bpm-6039",
      "sendback",
      "navigate",
      "capture"
    ]
  },
  "sendBackInitiate": {
    "group": "sendback",
    "title": "建立新的 initiate 工作",
    "tech": "initiate User Task",
    "layer": "bar",
    "effects": [],
    "system": "activiti",
    "path": [
      "authorize",
      "bpm-6039",
      "sendback",
      "navigate",
      "initiate"
    ]
  },
  "makerRework": {
    "group": "sendback",
    "title": "Maker 接續與重新送審",
    "tech": "人工接續 · Resume / Next / Confirm",
    "layer": "business",
    "effects": [],
    "path": [
      "maker-rework"
    ]
  },
  "makerFindReturned": {
    "group": "sendback",
    "title": "從 My Queue 找到退回交易",
    "tech": "My Queue · EJ 交易識別",
    "layer": "business",
    "effects": [],
    "path": [
      "maker-rework",
      "find"
    ]
  },
  "makerResume": {
    "group": "sendback",
    "title": "讀取既有流程與工作畫面",
    "tech": "resume_view · Task Resume / Task View",
    "layer": "business",
    "effects": [],
    "path": [
      "maker-rework",
      "resume"
    ]
  },
  "makerRestore": {
    "group": "sendback",
    "title": "恢復可修改的交易資料",
    "tech": "formKey / formData · WorkFlowID",
    "layer": "business",
    "effects": [],
    "path": [
      "maker-rework",
      "restore"
    ]
  },
  "makerEditReturned": {
    "group": "sendback",
    "title": "Maker 修改並準備再次送審",
    "tech": "Maker form / Next",
    "layer": "business",
    "effects": [],
    "path": [
      "maker-rework",
      "edit"
    ]
  },
  "makerNextEntry": {
    "group": "sendback",
    "title": "依條件接續至交易確認",
    "tech": "PreSubmit · Navigate / Initialize · process_bar_016",
    "layer": "business",
    "effects": [],
    "path": [
      "maker-rework",
      "next"
    ]
  },
  "sendBackRound": {
    "group": "sendback",
    "title": "重新送審，開始新的核決輪次",
    "tech": "Confirm · Queue Regeneration · DEV 2144",
    "layer": "business",
    "effects": [],
    "path": [
      "maker-rework",
      "resubmit"
    ]
  },
  "sharedAuth001": {
    "group": "shared-services",
    "title": "BOA_AUTH_001",
    "tech": "BOA_AUTH_001",
    "system": "bff"
  },
  "sharedAuth001Route": {
    "group": "shared-services",
    "title": "BAR · 核決需求 REST 路由",
    "tech": "/authorization/required · Action 6126",
    "system": "bar"
  },
  "sharedAuth001Process": {
    "group": "shared-services",
    "title": "BAR · 核決需求 Business Process",
    "tech": "process_bar_023",
    "system": "bar"
  },
  "sharedAuth001Policy": {
    "group": "shared-services",
    "title": "核決規則 · 本機或 Admin 路徑",
    "tech": "CB_AU_001 · UmsService",
    "system": "shared"
  },
  "sharedAuth002Route": {
    "group": "shared-services",
    "title": "共用 AUTH002 · REST Binding",
    "tech": "POST /authorization/insertIntoAuthQueue · 6122",
    "system": "bar"
  },
  "sharedAuth002Process": {
    "group": "shared-services",
    "title": "共用 AUTH002 · BAR Process",
    "tech": "process_BAR_011",
    "system": "bar"
  },
  "sharedAuth002": {
    "group": "shared-services",
    "title": "BOA_AUTH_002",
    "tech": "BOA_AUTH_002",
    "system": "bff"
  },
  "sharedEj001Request": {
    "group": "shared-services",
    "title": "共用 EJ001 · Request Transformer",
    "tech": "FetchTransactionFromEjRqTransformer",
    "system": "bff"
  },
  "sharedEj001Route": {
    "group": "shared-services",
    "title": "共用 EJ001 · EJ 查詢路由",
    "tech": "POST /ej/detail/view · 6115 → EJ7000",
    "system": "bar"
  },
  "sharedEj001Response": {
    "group": "shared-services",
    "title": "共用 EJ001 · Response Transformer",
    "tech": "FetchTransactionFromEjRsTransformer",
    "system": "bff"
  },
  "sharedEj001": {
    "group": "shared-services",
    "title": "BOA_EJ_001",
    "tech": "BOA_EJ_001",
    "system": "bff"
  },
  "sharedEj006Java": {
    "group": "shared-services",
    "title": "共用 EJ006 · 本機 Java Binding",
    "tech": "prepareTransactionDetailModel.prepare",
    "system": "bff"
  },
  "sharedEj006": {
    "group": "shared-services",
    "title": "BOA_EJ_006",
    "tech": "BOA_EJ_006",
    "system": "bff"
  },
  "sharedBpm008Route": {
    "group": "shared-services",
    "title": "共用 Navigate · BAR Routing",
    "tech": "/bpm/process/navigate · 6099 → process_bar_018",
    "system": "bar"
  },
  "sharedBpm008Tasks": {
    "group": "shared-services",
    "title": "共用 Navigate · Task 與變數",
    "tech": "WFMSRV0023 → FetchTransactionDetails → CB_AU_001 → WFMSRV0027",
    "system": "bar"
  },
  "sharedBpm008Complete": {
    "group": "shared-services",
    "title": "共用 Navigate · 推進工作",
    "tech": "WFMSRV0022 → UpdateTransactionDetails",
    "system": "bar"
  },
  "sharedBpm008": {
    "group": "shared-services",
    "title": "BOA_BPM_008",
    "tech": "BOA_BPM_008",
    "system": "bff"
  },
  "sharedBpm009Route": {
    "group": "shared-services",
    "title": "共用 Save · BAR Routing",
    "tech": "/bpm/process/save · 6101 → process_bar_020",
    "system": "bar"
  },
  "sharedBpm009Form": {
    "group": "shared-services",
    "title": "共用 Save · 保存表單",
    "tech": "WFMSRV0023 → BA_BPM_007 → BA_BPM_008 → BA_BPM_009 → BA_BPM_011",
    "system": "bar"
  },
  "sharedBpm009EJ": {
    "group": "shared-services",
    "title": "共用 Save · 更新 EJ",
    "tech": "FetchTransactionDetails → UpdateTransactionDetails",
    "system": "bar"
  },
  "sharedBpm009": {
    "group": "shared-services",
    "title": "BOA_BPM_009",
    "tech": "BOA_BPM_009",
    "system": "bff"
  },
  "authwf": {
    "group": "workflow",
    "title": "執行真正的 Queue Creation",
    "tech": "AUTHWF2010",
    "layer": "bar",
    "effects": [],
    "path": [
      "maker-create",
      "bpm-6037",
      "boa-auth-002",
      "authwf2010"
    ]
  },
  "binding": {
    "group": "workflow",
    "title": "從 Service ID 找到執行元件",
    "tech": "Service Binding"
  },
  "creationService": {
    "group": "workflow",
    "title": "處理服務輸入與輸出",
    "tech": "AuthorizationQueueCreationService"
  },
  "adapter": {
    "group": "workflow",
    "title": "依服務配置分派",
    "tech": "ADAPGENAPI"
  },
  "tasklet": {
    "group": "workflow",
    "title": "逐項建立交易核決工作",
    "tech": "AuthorizationQueueCreationTasklet.insertIntoAuthQueue()"
  },
  "cleanup": {
    "group": "workflow",
    "title": "視條件清除既有 Queue",
    "tech": "deleteDetailsFromQueue(transactionId, -100L)"
  },
  "iterate": {
    "group": "workflow",
    "title": "逐筆處理核決項目",
    "tech": "insertIntoAuthDetails()"
  },
  "normal": {
    "group": "workflow",
    "title": "一般交易核決",
    "tech": "BB_0001 · insertIntoAuthDetails()"
  },
  "exception": {
    "group": "workflow",
    "title": "其他業務例外核決",
    "tech": "Business Exception Matrix"
  },
  "return": {
    "group": "workflow",
    "title": "回傳服務結果",
    "tech": "BOA_AUTH_002 完成"
  }
});
