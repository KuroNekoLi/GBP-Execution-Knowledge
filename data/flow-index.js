registerData("flow-index", {
  "flows": {
    "maker-checker": [],
    "maker-create": [
      "maker-create"
    ],
    "confirm": [
      "maker-submit"
    ],
    "boa-auth-002": [
      "maker-submit",
      "boa-auth-002"
    ],
    "authwf2010": [
      "maker-submit",
      "boa-auth-002",
      "authwf2010"
    ],
    "initial-requirements": [
      "maker-submit",
      "boa-auth-002",
      "authwf2010",
      "query"
    ],
    "persist-per-path": [
      "maker-submit",
      "boa-auth-002",
      "authwf2010",
      "pathLoop"
    ],
    "persist-detail": [
      "maker-submit",
      "boa-auth-002",
      "authwf2010",
      "pathLoop",
      "detailBuild"
    ],
    "checker": [
      "checker"
    ],
    "checker-approve": [
      "authorize"
    ],
    "checker-completion": [
      "authorize",
      "completion"
    ],
    "checker-remaining": [
      "authorize",
      "completion",
      "remaining"
    ],
    "checker-final": [
      "authorize",
      "final"
    ],
    "checker-partial": [
      "authorize",
      "partial"
    ],
    "checker-sendback": [
      "authorize",
      "sendback"
    ],
    "sendback-navigate": [
      "authorize",
      "sendback",
      "navigate"
    ],
    "maker-rework": [
      "maker-rework"
    ],
    "checker-reject": [
      "authorize",
      "reject"
    ],
    "reject-bar": [
      "authorize",
      "reject",
      "bar-authorize"
    ],
    "reject-post": [
      "authorize",
      "reject",
      "bar-authorize",
      "post"
    ]
  },
  "steps": [
    {
      "title": "Maker 建立交易",
      "tech": "Initialize / Navigate / Summary",
      "path": [
        "maker-create"
      ],
      "node": "makerLifecycle",
      "scenarios": [
        "approve-yes",
        "approve-exception",
        "approve-exception-unknown",
        "approve-no",
        "approve-unknown",
        "sendback",
        "sendback-initiate",
        "reject"
      ]
    },
    {
      "title": "初始化交易與流程",
      "tech": "Initialize · process_bar_016",
      "path": [
        "maker-create",
        "initialize"
      ],
      "node": "makerInitialize",
      "scenarios": [
        "approve-yes",
        "approve-exception",
        "approve-exception-unknown",
        "approve-no",
        "approve-unknown",
        "sendback",
        "sendback-initiate",
        "reject"
      ]
    },
    {
      "title": "填寫與保存交易資料",
      "tech": "captureForm · Save / Navigate",
      "path": [
        "maker-create",
        "form"
      ],
      "node": "makerForm",
      "scenarios": [
        "approve-yes",
        "approve-exception",
        "approve-exception-unknown",
        "approve-no",
        "approve-unknown",
        "sendback",
        "sendback-initiate",
        "reject"
      ]
    },
    {
      "title": "進入交易確認",
      "tech": "Navigate · summary",
      "path": [
        "maker-create",
        "summary"
      ],
      "node": "makerSummary",
      "scenarios": [
        "approve-yes",
        "approve-exception",
        "approve-exception-unknown",
        "approve-no",
        "approve-unknown",
        "sendback",
        "sendback-initiate",
        "reject"
      ]
    },
    {
      "title": "Maker 交易送審",
      "tech": "BFF Confirm v186",
      "path": [
        "maker-submit"
      ],
      "node": "confirm",
      "scenarios": [
        "approve-yes",
        "approve-exception",
        "approve-exception-unknown",
        "approve-no",
        "approve-unknown",
        "sendback",
        "sendback-initiate",
        "reject"
      ]
    },
    {
      "title": "判斷是否需要核決",
      "tech": "BOA_AUTH_001",
      "path": [
        "maker-submit",
        "need"
      ],
      "node": "need",
      "scenarios": [
        "approve-yes",
        "approve-exception",
        "approve-exception-unknown",
        "approve-no",
        "approve-unknown",
        "sendback",
        "sendback-initiate",
        "reject"
      ]
    },
    {
      "title": "取得相關交易資訊",
      "tech": "BOA_EJ_020",
      "path": [
        "maker-submit",
        "ej20"
      ],
      "node": "ej20",
      "scenarios": [
        "approve-yes",
        "approve-exception",
        "approve-exception-unknown",
        "approve-no",
        "approve-unknown",
        "sendback",
        "sendback-initiate",
        "reject"
      ]
    },
    {
      "title": "執行交易處理",
      "tech": "OPType 6 / Put",
      "path": [
        "maker-submit",
        "put"
      ],
      "node": "put",
      "scenarios": [
        "approve-yes",
        "approve-exception",
        "approve-exception-unknown",
        "approve-no",
        "approve-unknown",
        "sendback",
        "sendback-initiate",
        "reject"
      ]
    },
    {
      "title": "建立核決工作",
      "tech": "BOA_AUTH_002",
      "path": [
        "maker-submit",
        "boa-auth-002"
      ],
      "node": "bff",
      "scenarios": [
        "approve-yes",
        "approve-exception",
        "approve-exception-unknown",
        "approve-no",
        "approve-unknown",
        "sendback",
        "sendback-initiate",
        "reject"
      ]
    },
    {
      "title": "取得交易資料",
      "tech": "FetchTransactionDetails",
      "path": [
        "maker-submit",
        "boa-auth-002",
        "fetch"
      ],
      "node": "fetch",
      "scenarios": [
        "approve-yes",
        "approve-exception",
        "approve-exception-unknown",
        "approve-no",
        "approve-unknown",
        "sendback",
        "sendback-initiate",
        "reject"
      ]
    },
    {
      "title": "整理核決輸入",
      "tech": "ExceptionInsertionRestPrepareInput",
      "path": [
        "maker-submit",
        "boa-auth-002",
        "prepare"
      ],
      "node": "prepare",
      "scenarios": [
        "approve-yes",
        "approve-exception",
        "approve-exception-unknown",
        "approve-no",
        "approve-unknown",
        "sendback",
        "sendback-initiate",
        "reject"
      ]
    },
    {
      "title": "執行核決工作流程",
      "tech": "AUTHWF2010",
      "path": [
        "maker-submit",
        "boa-auth-002",
        "authwf2010"
      ],
      "node": "authwf",
      "scenarios": [
        "approve-yes",
        "approve-exception",
        "approve-exception-unknown",
        "approve-no",
        "approve-unknown",
        "sendback",
        "sendback-initiate",
        "reject"
      ]
    },
    {
      "title": "取得這筆交易的核決要求",
      "tech": "BB_0001 · UMS",
      "path": [
        "maker-submit",
        "boa-auth-002",
        "authwf2010",
        "query"
      ],
      "node": "initialQuery",
      "scenarios": [
        "approve-yes",
        "approve-exception",
        "approve-exception-unknown",
        "approve-no",
        "approve-unknown",
        "sendback",
        "sendback-initiate",
        "reject"
      ]
    },
    {
      "title": "整理交易的核決查詢條件",
      "tech": "ApproverRequestMessage",
      "path": [
        "maker-submit",
        "boa-auth-002",
        "authwf2010",
        "query",
        "request"
      ],
      "node": "request",
      "scenarios": [
        "approve-yes",
        "approve-exception",
        "approve-exception-unknown",
        "approve-no",
        "approve-unknown",
        "sendback",
        "sendback-initiate",
        "reject"
      ]
    },
    {
      "title": "取得初始核決要求",
      "tech": "fetchInitAuthorizersFromAuthMatrix()",
      "path": [
        "maker-submit",
        "boa-auth-002",
        "authwf2010",
        "query",
        "ums"
      ],
      "node": "ums",
      "scenarios": [
        "approve-yes",
        "approve-exception",
        "approve-exception-unknown",
        "approve-no",
        "approve-unknown",
        "sendback",
        "sendback-initiate",
        "reject"
      ]
    },
    {
      "title": "依核決路徑分組",
      "tech": "groupApproversByMatrixPathId()",
      "path": [
        "maker-submit",
        "boa-auth-002",
        "authwf2010",
        "group"
      ],
      "node": "group",
      "scenarios": [
        "approve-yes",
        "approve-exception",
        "approve-exception-unknown",
        "approve-no",
        "approve-unknown",
        "sendback",
        "sendback-initiate",
        "reject"
      ]
    },
    {
      "title": "建立各 Path 的核決工作",
      "tech": "Per Path · 迴圈",
      "path": [
        "maker-submit",
        "boa-auth-002",
        "authwf2010",
        "pathLoop"
      ],
      "node": "pathLoop",
      "scenarios": [
        "approve-yes",
        "approve-exception",
        "approve-exception-unknown",
        "approve-no",
        "approve-unknown",
        "sendback",
        "sendback-initiate",
        "reject"
      ]
    },
    {
      "title": "組成核決工作主紀錄",
      "tech": "buildHbcTxnAuthQueueDtl()",
      "path": [
        "maker-submit",
        "boa-auth-002",
        "authwf2010",
        "pathLoop",
        "masterBuild"
      ],
      "node": "masterBuild",
      "scenarios": [
        "approve-yes",
        "approve-exception",
        "approve-exception-unknown",
        "approve-no",
        "approve-unknown",
        "sendback",
        "sendback-initiate",
        "reject"
      ]
    },
    {
      "title": "保存核決工作主紀錄",
      "tech": "Queue Master persistence · offset 331",
      "path": [
        "maker-submit",
        "boa-auth-002",
        "authwf2010",
        "pathLoop",
        "masterSave"
      ],
      "node": "masterSave",
      "scenarios": [
        "approve-yes",
        "approve-exception",
        "approve-exception-unknown",
        "approve-no",
        "approve-unknown",
        "sendback",
        "sendback-initiate",
        "reject"
      ]
    },
    {
      "title": "建立對應核決明細",
      "tech": "insertAuthorizersFromTransactionAuthMatrix()",
      "path": [
        "maker-submit",
        "boa-auth-002",
        "authwf2010",
        "pathLoop",
        "detailBuild"
      ],
      "node": "detailBuild",
      "scenarios": [
        "approve-yes",
        "approve-exception",
        "approve-exception-unknown",
        "approve-no",
        "approve-unknown",
        "sendback",
        "sendback-initiate",
        "reject"
      ]
    },
    {
      "title": "取得階段的核決條件",
      "tech": "Approver / stageInfoMap",
      "path": [
        "maker-submit",
        "boa-auth-002",
        "authwf2010",
        "pathLoop",
        "detailBuild",
        "stageInfo"
      ],
      "node": "stageInfo",
      "scenarios": [
        "approve-yes",
        "approve-exception",
        "approve-exception-unknown",
        "approve-no",
        "approve-unknown",
        "sendback",
        "sendback-initiate",
        "reject"
      ]
    },
    {
      "title": "保存核決要求與狀態",
      "tech": "saveHbcTxnAuthQueueAuthrzDtl()",
      "path": [
        "maker-submit",
        "boa-auth-002",
        "authwf2010",
        "pathLoop",
        "detailBuild",
        "detailSave"
      ],
      "node": "detailSave",
      "scenarios": [
        "approve-yes",
        "approve-exception",
        "approve-exception-unknown",
        "approve-no",
        "approve-unknown",
        "sendback",
        "sendback-initiate",
        "reject"
      ]
    },
    {
      "title": "推進至等待核決",
      "tech": "BOA_BPM_008 · Navigate",
      "path": [
        "maker-submit",
        "boa-bpm-008"
      ],
      "node": "navigate",
      "scenarios": [
        "approve-yes",
        "approve-exception",
        "approve-exception-unknown",
        "approve-no",
        "approve-unknown",
        "sendback",
        "sendback-initiate",
        "reject"
      ]
    },
    {
      "title": "Checker 接手交易",
      "tech": "Checker",
      "path": [
        "checker"
      ],
      "node": "checker",
      "scenarios": [
        "approve-yes",
        "approve-exception",
        "approve-exception-unknown",
        "approve-no",
        "approve-unknown",
        "sendback",
        "sendback-initiate",
        "reject"
      ]
    },
    {
      "title": "查找待核決工作",
      "tech": "Queue Search · My / Pool",
      "path": [
        "checker",
        "queue"
      ],
      "node": "checkerQueue",
      "scenarios": [
        "approve-yes",
        "approve-exception",
        "approve-exception-unknown",
        "approve-no",
        "approve-unknown",
        "sendback",
        "sendback-initiate",
        "reject"
      ]
    },
    {
      "title": "檢視核決交易",
      "tech": "BOA_AUTH_004",
      "path": [
        "checker",
        "view"
      ],
      "node": "checkerView",
      "scenarios": [
        "approve-yes",
        "approve-exception",
        "approve-exception-unknown",
        "approve-no",
        "approve-unknown",
        "sendback",
        "sendback-initiate",
        "reject"
      ]
    },
    {
      "title": "認領核決工作",
      "tech": "BOA_AUTH_007 · /authorization/queue/claimOrUnclaim",
      "path": [
        "checker",
        "claim"
      ],
      "node": "checkerClaim",
      "scenarios": [
        "approve-yes",
        "approve-exception",
        "approve-exception-unknown",
        "approve-no",
        "approve-unknown",
        "sendback",
        "sendback-initiate",
        "reject"
      ]
    },
    {
      "title": "Checker 執行核決",
      "tech": "核決情境",
      "path": [
        "authorize"
      ],
      "node": "checkerApprove",
      "scenarios": [
        "approve-yes",
        "approve-exception",
        "approve-exception-unknown",
        "approve-no",
        "approve-unknown",
        "sendback",
        "sendback-initiate",
        "reject"
      ]
    },
    {
      "title": "準備交易模型",
      "tech": "BOA_EJ_006",
      "path": [
        "authorize",
        "prepare"
      ],
      "node": "approvePrepare",
      "scenarios": [
        "approve-yes",
        "approve-exception",
        "approve-exception-unknown",
        "approve-no",
        "approve-unknown",
        "sendback",
        "sendback-initiate",
        "reject"
      ]
    },
    {
      "title": "讀取既有 EJ",
      "tech": "BOA_EJ_001",
      "path": [
        "authorize",
        "fetch"
      ],
      "node": "approveFetch",
      "scenarios": [
        "approve-yes",
        "approve-exception",
        "approve-exception-unknown",
        "approve-no",
        "approve-unknown",
        "sendback",
        "sendback-initiate",
        "reject"
      ]
    },
    {
      "title": "驗證覆核資料（通過）",
      "tech": "BOA_REKEY_002",
      "path": [
        "authorize",
        "rekey"
      ],
      "node": "approveRekey",
      "scenarios": [
        "approve-yes",
        "approve-exception",
        "approve-exception-unknown",
        "approve-no",
        "approve-unknown",
        "sendback",
        "sendback-initiate",
        "reject"
      ]
    },
    {
      "title": "識別核決動作",
      "tech": "BOA_EJ_019",
      "path": [
        "authorize",
        "decide"
      ],
      "node": "approveDecide",
      "scenarios": [
        "approve-yes",
        "approve-exception",
        "approve-exception-unknown",
        "approve-no",
        "approve-unknown",
        "sendback",
        "sendback-initiate",
        "reject"
      ]
    },
    {
      "title": "預判核決要求是否滿足",
      "tech": "BOA_AUTH_010",
      "path": [
        "authorize",
        "completion"
      ],
      "node": "approveCheck",
      "scenarios": [
        "approve-yes",
        "approve-exception",
        "approve-exception-unknown",
        "approve-no",
        "approve-unknown"
      ]
    },
    {
      "title": "取得交易與核決上下文",
      "tech": "process_bar_033",
      "path": [
        "authorize",
        "completion",
        "fetch"
      ],
      "node": "approveCheckFetch",
      "scenarios": [
        "approve-yes",
        "approve-exception",
        "approve-exception-unknown",
        "approve-no",
        "approve-unknown"
      ]
    },
    {
      "title": "檢查是否允許核決",
      "tech": "AuthorizationOperationAllowedCheckDecider",
      "path": [
        "authorize",
        "completion",
        "allowed"
      ],
      "node": "approveCheckAllowed",
      "scenarios": [
        "approve-yes",
        "approve-exception",
        "approve-exception-unknown",
        "approve-no",
        "approve-unknown"
      ]
    },
    {
      "title": "辨別核決類型",
      "tech": "AuthorizationBizExcptnTypeDecider",
      "path": [
        "authorize",
        "completion",
        "type"
      ],
      "node": "approveCheckType",
      "scenarios": [
        "approve-yes",
        "approve-exception",
        "approve-exception-unknown",
        "approve-no",
        "approve-unknown"
      ]
    },
    {
      "title": "計算目前及後續核決要求",
      "tech": "getNextAuthorizerLevels()",
      "path": [
        "authorize",
        "completion",
        "remaining"
      ],
      "node": "approveRemaining",
      "scenarios": [
        "approve-yes",
        "approve-exception",
        "approve-exception-unknown",
        "approve-no",
        "approve-unknown"
      ]
    },
    {
      "title": "取得核決運算紀錄",
      "tech": "fetchQueueTransactionMatrixDetails · Previous Approvers List",
      "path": [
        "authorize",
        "completion",
        "remaining",
        "queue-input"
      ],
      "node": "approveQueueInput",
      "scenarios": [
        "approve-yes",
        "approve-exception",
        "approve-exception-unknown",
        "approve-no",
        "approve-unknown"
      ]
    },
    {
      "title": "判斷目前 Stage 是否滿足",
      "tech": "TransactionAuthorizationServices.getNextAuthorizer · levelCount / stageCount",
      "path": [
        "authorize",
        "completion",
        "remaining",
        "stage"
      ],
      "node": "approveStageCalc",
      "scenarios": [
        "approve-yes",
        "approve-exception",
        "approve-exception-unknown",
        "approve-no",
        "approve-unknown"
      ]
    },
    {
      "title": "判斷是否仍有後續核決要求",
      "tech": "getNextStageApproversFromMatrix · pathCompleted",
      "path": [
        "authorize",
        "completion",
        "remaining",
        "path"
      ],
      "node": "approvePathCalc",
      "scenarios": [
        "approve-yes",
        "approve-exception",
        "approve-exception-unknown",
        "approve-no",
        "approve-unknown"
      ]
    },
    {
      "title": "判斷整體核決要求是否滿足",
      "tech": "AuthorizationCheckNextAuthorizers.decide",
      "path": [
        "authorize",
        "completion",
        "overall"
      ],
      "node": "approveOverall",
      "scenarios": [
        "approve-yes",
        "approve-exception",
        "approve-exception-unknown",
        "approve-no",
        "approve-unknown"
      ]
    },
    {
      "title": "回傳完成預判結果",
      "tech": "AuthorizationQueueUpdationTransformer · flow_4.0 Result",
      "path": [
        "authorize",
        "completion",
        "bar-response"
      ],
      "node": "approveBarResponse",
      "scenarios": [
        "approve-yes",
        "approve-exception",
        "approve-exception-unknown",
        "approve-no",
        "approve-unknown"
      ]
    },
    {
      "title": "轉換完成預判並選擇後續路徑",
      "tech": "AuthorizationCompletedCheckTransformer · authCompleted → approvalCompleted",
      "path": [
        "authorize",
        "completion",
        "result"
      ],
      "node": "approveCheckResult",
      "scenarios": [
        "approve-yes",
        "approve-exception",
        "approve-exception-unknown",
        "approve-no",
        "approve-unknown"
      ]
    },
    {
      "title": "執行最終核准後續",
      "tech": "approvalCompleted=yes",
      "path": [
        "authorize",
        "final"
      ],
      "node": "approveFinal",
      "scenarios": [
        "approve-yes",
        "approve-exception",
        "approve-exception-unknown"
      ]
    },
    {
      "title": "執行核准業務",
      "tech": "OPType 3",
      "path": [
        "authorize",
        "final",
        "op3"
      ],
      "node": "approveOp3",
      "scenarios": [
        "approve-yes",
        "approve-exception",
        "approve-exception-unknown"
      ]
    },
    {
      "title": "取出核准服務結果",
      "tech": "OPType 10",
      "path": [
        "authorize",
        "final",
        "op10"
      ],
      "node": "approveOp10",
      "scenarios": [
        "approve-yes",
        "approve-exception",
        "approve-exception-unknown"
      ]
    },
    {
      "title": "保存流程業務屬性",
      "tech": "BOA_BPM_009 · Save",
      "path": [
        "authorize",
        "final",
        "save"
      ],
      "node": "approveSave",
      "scenarios": [
        "approve-yes",
        "approve-exception",
        "approve-exception-unknown"
      ]
    },
    {
      "title": "更新核決結果",
      "tech": "BOA_AUTH_008_2",
      "path": [
        "authorize",
        "final",
        "bar-authorize"
      ],
      "node": "approveBar",
      "scenarios": [
        "approve-yes",
        "approve-exception",
        "approve-exception-unknown"
      ]
    },
    {
      "title": "檢查核准業務例外",
      "tech": "BOA_AUTH_003",
      "path": [
        "authorize",
        "final",
        "exceptions"
      ],
      "node": "approveException",
      "scenarios": [
        "approve-yes",
        "approve-exception",
        "approve-exception-unknown"
      ]
    },
    {
      "title": "送出通知（無例外）",
      "tech": "BOA_USR_020",
      "path": [
        "authorize",
        "final",
        "notify"
      ],
      "node": "approveNotify",
      "scenarios": [
        "approve-yes"
      ]
    },
    {
      "title": "處理核准後的例外核決",
      "tech": "BOA_AUTH_009",
      "path": [
        "authorize",
        "final",
        "exception-auth"
      ],
      "node": "approveExceptionAuth",
      "scenarios": [
        "approve-exception"
      ]
    },
    {
      "title": "執行例外分支的交易後續",
      "tech": "BOA_EJ_007",
      "path": [
        "authorize",
        "final",
        "exception-ej"
      ],
      "node": "approveExceptionEJ",
      "scenarios": [
        "approve-exception"
      ]
    },
    {
      "title": "保存本次核決，等待後續核決要求",
      "tech": "approvalCompleted=no",
      "path": [
        "authorize",
        "partial"
      ],
      "node": "approvePartial",
      "scenarios": [
        "approve-no"
      ]
    },
    {
      "title": "處理本次核決結果",
      "tech": "BOA_AUTH_008_1",
      "path": [
        "authorize",
        "partial",
        "bar-authorize"
      ],
      "node": "authorizePartial",
      "scenarios": [
        "approve-no"
      ]
    },
    {
      "title": "執行非退回後續處理",
      "tech": "BAR_USR_017",
      "path": [
        "authorize",
        "partial",
        "followup"
      ],
      "node": "notifyNonSendBack",
      "scenarios": [
        "approve-no"
      ]
    },
    {
      "title": "執行後續通知並結束本次編排",
      "tech": "BOA_USR_019",
      "path": [
        "authorize",
        "partial",
        "notify"
      ],
      "node": "notifyCommon",
      "scenarios": [
        "approve-no"
      ]
    },
    {
      "title": "執行退回相關處理",
      "tech": "authorizerAction=sendBack",
      "path": [
        "authorize",
        "sendback"
      ],
      "node": "sendBackRoute",
      "scenarios": [
        "sendback",
        "sendback-initiate"
      ]
    },
    {
      "title": "執行交易專屬退回操作",
      "tech": "OPType 5",
      "path": [
        "authorize",
        "sendback",
        "op5"
      ],
      "node": "sendBackOp",
      "scenarios": [
        "sendback",
        "sendback-initiate"
      ]
    },
    {
      "title": "處理退回核決結果",
      "tech": "BOA_AUTH_008_1",
      "path": [
        "authorize",
        "sendback",
        "bar-authorize"
      ],
      "node": "authorizeSendBack",
      "scenarios": [
        "sendback",
        "sendback-initiate"
      ]
    },
    {
      "title": "將流程交還 Maker",
      "tech": "BOA_BPM_008 · POST /bpm/process/navigate · process_bar_018",
      "path": [
        "authorize",
        "sendback",
        "navigate"
      ],
      "node": "sendBackNavigate",
      "scenarios": [
        "sendback",
        "sendback-initiate"
      ]
    },
    {
      "title": "定位目前待核決工作",
      "tech": "WFMSRV0023 · process_bar_018",
      "path": [
        "authorize",
        "sendback",
        "navigate",
        "find-task"
      ],
      "node": "sendBackFindTask",
      "scenarios": [
        "sendback",
        "sendback-initiate"
      ]
    },
    {
      "title": "準備退回導航參數",
      "tech": "DefaultBarBpmRqTransform · WFMSRV0027",
      "path": [
        "authorize",
        "sendback",
        "navigate",
        "variables"
      ],
      "node": "sendBackVariables",
      "scenarios": [
        "sendback",
        "sendback-initiate"
      ]
    },
    {
      "title": "完成舊 authorization Task",
      "tech": "WFMSRV0022 · ChannelsBpmManager.claimCompleteAndFindNext",
      "path": [
        "authorize",
        "sendback",
        "navigate",
        "complete"
      ],
      "node": "sendBackComplete",
      "scenarios": [
        "sendback",
        "sendback-initiate"
      ]
    },
    {
      "title": "選擇退回的 Maker 工作點",
      "tech": "User BPM v146 · menuInitiation gateway",
      "path": [
        "authorize",
        "sendback",
        "navigate",
        "destination"
      ],
      "node": "sendBackDestination",
      "scenarios": [
        "sendback",
        "sendback-initiate"
      ]
    },
    {
      "title": "建立新的 captureForm 工作",
      "tech": "captureForm User Task",
      "path": [
        "authorize",
        "sendback",
        "navigate",
        "capture"
      ],
      "node": "sendBackCapture",
      "scenarios": [
        "sendback"
      ]
    },
    {
      "title": "執行後續通知並結束本次編排",
      "tech": "BOA_USR_019",
      "path": [
        "authorize",
        "sendback",
        "notify"
      ],
      "node": "notifyCommon",
      "scenarios": [
        "sendback",
        "sendback-initiate"
      ]
    },
    {
      "title": "Maker 接續與重新送審",
      "tech": "等待 Maker 主動接續",
      "path": [
        "maker-rework"
      ],
      "node": "makerRework",
      "scenarios": [
        "sendback",
        "sendback-initiate"
      ]
    },
    {
      "title": "從 My Queue 找到退回交易",
      "tech": "My Queue · EJ 交易識別",
      "path": [
        "maker-rework",
        "find"
      ],
      "node": "makerFindReturned",
      "scenarios": [
        "sendback",
        "sendback-initiate"
      ]
    },
    {
      "title": "讀取既有流程與工作畫面",
      "tech": "resume_view · Task Resume / Task View",
      "path": [
        "maker-rework",
        "resume"
      ],
      "node": "makerResume",
      "scenarios": [
        "sendback",
        "sendback-initiate"
      ]
    },
    {
      "title": "恢復可修改的交易資料",
      "tech": "formKey / formData · WorkFlowID",
      "path": [
        "maker-rework",
        "restore"
      ],
      "node": "makerRestore",
      "scenarios": [
        "sendback",
        "sendback-initiate"
      ]
    },
    {
      "title": "Maker 修改並準備再次送審",
      "tech": "Maker form / Next",
      "path": [
        "maker-rework",
        "edit"
      ],
      "node": "makerEditReturned",
      "scenarios": [
        "sendback",
        "sendback-initiate"
      ]
    },
    {
      "title": "依條件接續至交易確認",
      "tech": "PreSubmit · Navigate / Initialize · process_bar_016",
      "path": [
        "maker-rework",
        "next"
      ],
      "node": "makerNextEntry",
      "scenarios": [
        "sendback",
        "sendback-initiate"
      ]
    },
    {
      "title": "重新送審，開始新的核決輪次",
      "tech": "Confirm · Queue Regeneration · DEV 2144",
      "path": [
        "maker-rework",
        "resubmit"
      ],
      "node": "sendBackRound",
      "scenarios": [
        "sendback",
        "sendback-initiate"
      ]
    },
    {
      "title": "建立新的 initiate 工作",
      "tech": "initiate User Task",
      "path": [
        "authorize",
        "sendback",
        "navigate",
        "initiate"
      ],
      "node": "sendBackInitiate",
      "scenarios": [
        "sendback-initiate"
      ]
    },
    {
      "title": "執行拒絕相關處理",
      "tech": "authorizerAction=reject",
      "path": [
        "authorize",
        "reject"
      ],
      "node": "rejectRoute",
      "scenarios": [
        "reject"
      ]
    },
    {
      "title": "執行交易專屬拒絕操作",
      "tech": "OPType 4",
      "path": [
        "authorize",
        "reject",
        "op4"
      ],
      "node": "rejectOp",
      "scenarios": [
        "reject"
      ]
    },
    {
      "title": "處理拒絕核決結果",
      "tech": "BOA_AUTH_008_1 · POST /authorization/authorize · Stack 3",
      "path": [
        "authorize",
        "reject",
        "bar-authorize"
      ],
      "node": "authorizeReject",
      "scenarios": [
        "reject"
      ]
    },
    {
      "title": "取得原交易資料",
      "tech": "Stack 3 · FetchTransactionDetails",
      "path": [
        "authorize",
        "reject",
        "bar-authorize",
        "fetch"
      ],
      "node": "rejectFetch",
      "scenarios": [
        "reject"
      ]
    },
    {
      "title": "檢查交易是否允許拒絕",
      "tech": "Stack 3 · authorization operation gate",
      "path": [
        "authorize",
        "reject",
        "bar-authorize",
        "allowed"
      ],
      "node": "rejectAllowed",
      "scenarios": [
        "reject"
      ]
    },
    {
      "title": "保存拒絕核決結果",
      "tech": "AuthorizationQueueUpdationService · updateAuthQueue",
      "path": [
        "authorize",
        "reject",
        "bar-authorize",
        "queue-update"
      ],
      "node": "rejectQueueUpdate",
      "scenarios": [
        "reject"
      ]
    },
    {
      "title": "依條件處理拒絕後續",
      "tech": "Common Stack 3 · flow_5.0–5.2",
      "path": [
        "authorize",
        "reject",
        "bar-authorize",
        "post"
      ],
      "node": "rejectPost",
      "scenarios": [
        "reject"
      ]
    },
    {
      "title": "REST 配置略過 Task 相關操作",
      "tech": "BusinessArchRestFlowSkip · isFromRest · skipBpm",
      "path": [
        "authorize",
        "reject",
        "bar-authorize",
        "post",
        "skip-bpm"
      ],
      "node": "rejectSkipBpm",
      "scenarios": [
        "reject"
      ]
    },
    {
      "title": "更新拒絕後的 EJ 業務狀態",
      "tech": "flow_5.2 · UpdateTxnStatusFromAuthStackPrepare · UpdateTransactionDetails",
      "path": [
        "authorize",
        "reject",
        "bar-authorize",
        "post",
        "ej-update"
      ],
      "node": "rejectEJUpdate",
      "scenarios": [
        "reject"
      ]
    },
    {
      "title": "執行非退回後續處理",
      "tech": "BAR_USR_017",
      "path": [
        "authorize",
        "reject",
        "followup"
      ],
      "node": "notifyNonSendBack",
      "scenarios": [
        "reject"
      ]
    },
    {
      "title": "執行後續通知並結束本次編排",
      "tech": "BOA_USR_019",
      "path": [
        "authorize",
        "reject",
        "notify"
      ],
      "node": "notifyCommon",
      "scenarios": [
        "reject"
      ]
    }
  ],
  "flowScenarios": {
    "maker-checker": [
      "approve-yes",
      "approve-exception",
      "approve-exception-unknown",
      "approve-no",
      "approve-unknown",
      "sendback",
      "sendback-initiate",
      "reject"
    ],
    "maker-create": [
      "approve-yes",
      "approve-exception",
      "approve-exception-unknown",
      "approve-no",
      "approve-unknown",
      "sendback",
      "sendback-initiate",
      "reject"
    ],
    "confirm": [
      "approve-yes",
      "approve-exception",
      "approve-exception-unknown",
      "approve-no",
      "approve-unknown",
      "sendback",
      "sendback-initiate",
      "reject"
    ],
    "boa-auth-002": [
      "approve-yes",
      "approve-exception",
      "approve-exception-unknown",
      "approve-no",
      "approve-unknown",
      "sendback",
      "sendback-initiate",
      "reject"
    ],
    "authwf2010": [
      "approve-yes",
      "approve-exception",
      "approve-exception-unknown",
      "approve-no",
      "approve-unknown",
      "sendback",
      "sendback-initiate",
      "reject"
    ],
    "initial-requirements": [
      "approve-yes",
      "approve-exception",
      "approve-exception-unknown",
      "approve-no",
      "approve-unknown",
      "sendback",
      "sendback-initiate",
      "reject"
    ],
    "persist-per-path": [
      "approve-yes",
      "approve-exception",
      "approve-exception-unknown",
      "approve-no",
      "approve-unknown",
      "sendback",
      "sendback-initiate",
      "reject"
    ],
    "persist-detail": [
      "approve-yes",
      "approve-exception",
      "approve-exception-unknown",
      "approve-no",
      "approve-unknown",
      "sendback",
      "sendback-initiate",
      "reject"
    ],
    "checker": [
      "approve-yes",
      "approve-exception",
      "approve-exception-unknown",
      "approve-no",
      "approve-unknown",
      "sendback",
      "sendback-initiate",
      "reject"
    ],
    "checker-approve": [
      "approve-yes",
      "approve-exception",
      "approve-exception-unknown",
      "approve-no",
      "approve-unknown",
      "sendback",
      "sendback-initiate",
      "reject"
    ],
    "checker-completion": [
      "approve-yes",
      "approve-exception",
      "approve-exception-unknown",
      "approve-no",
      "approve-unknown"
    ],
    "checker-remaining": [
      "approve-yes",
      "approve-exception",
      "approve-exception-unknown",
      "approve-no",
      "approve-unknown"
    ],
    "checker-final": [
      "approve-yes",
      "approve-exception",
      "approve-exception-unknown"
    ],
    "checker-partial": [
      "approve-no"
    ],
    "checker-sendback": [
      "sendback",
      "sendback-initiate"
    ],
    "sendback-navigate": [
      "sendback",
      "sendback-initiate"
    ],
    "maker-rework": [
      "sendback",
      "sendback-initiate"
    ],
    "checker-reject": [
      "reject"
    ],
    "reject-bar": [
      "reject"
    ],
    "reject-post": [
      "reject"
    ]
  }
});
