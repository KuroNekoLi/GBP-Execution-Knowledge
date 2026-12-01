registerData("flow-index", {
  "flows": {
    "maker-checker": [],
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
      "checker",
      "approve"
    ],
    "checker-completion": [
      "checker",
      "approve",
      "completion"
    ],
    "checker-final": [
      "checker",
      "approve",
      "final"
    ]
  },
  "steps": [
    {
      "title": "Maker 交易送審",
      "tech": "BFF Confirm v186",
      "path": [
        "maker-submit"
      ],
      "node": "confirm"
    },
    {
      "title": "Checker 核決",
      "tech": "Checker",
      "path": [
        "checker"
      ],
      "node": "checker"
    },
    {
      "title": "判斷是否需要核決",
      "tech": "BOA_AUTH_001",
      "path": [
        "maker-submit",
        "need"
      ],
      "node": "need"
    },
    {
      "title": "取得相關交易資訊",
      "tech": "BOA_EJ_020",
      "path": [
        "maker-submit",
        "ej20"
      ],
      "node": "ej20"
    },
    {
      "title": "執行交易處理",
      "tech": "OPType 6 / Put",
      "path": [
        "maker-submit",
        "put"
      ],
      "node": "put"
    },
    {
      "title": "建立核決工作",
      "tech": "BOA_AUTH_002",
      "path": [
        "maker-submit",
        "boa-auth-002"
      ],
      "node": "bff"
    },
    {
      "title": "推進至等待核決",
      "tech": "BOA_BPM_008 · Navigate",
      "path": [
        "maker-submit",
        "boa-bpm-008"
      ],
      "node": "navigate"
    },
    {
      "title": "取得交易資料",
      "tech": "FetchTransactionDetails",
      "path": [
        "maker-submit",
        "boa-auth-002",
        "fetch"
      ],
      "node": "fetch"
    },
    {
      "title": "整理核決輸入",
      "tech": "ExceptionInsertionRestPrepareInput",
      "path": [
        "maker-submit",
        "boa-auth-002",
        "prepare"
      ],
      "node": "prepare"
    },
    {
      "title": "執行核決工作流程",
      "tech": "AUTHWF2010",
      "path": [
        "maker-submit",
        "boa-auth-002",
        "authwf2010"
      ],
      "node": "authwf"
    },
    {
      "title": "查詢核決要求",
      "tech": "BB_0001 · UMS",
      "path": [
        "maker-submit",
        "boa-auth-002",
        "authwf2010",
        "query"
      ],
      "node": "initialQuery"
    },
    {
      "title": "依 Path 分組",
      "tech": "groupApproversByMatrixPathId()",
      "path": [
        "maker-submit",
        "boa-auth-002",
        "authwf2010",
        "group"
      ],
      "node": "group"
    },
    {
      "title": "逐 Path 建立並保存",
      "tech": "Per Path · 迴圈",
      "path": [
        "maker-submit",
        "boa-auth-002",
        "authwf2010",
        "pathLoop"
      ],
      "node": "pathLoop"
    },
    {
      "title": "組成初始查詢條件",
      "tech": "ApproverRequestMessage",
      "path": [
        "maker-submit",
        "boa-auth-002",
        "authwf2010",
        "query",
        "request"
      ],
      "node": "request"
    },
    {
      "title": "向 UMS 查詢初始資格",
      "tech": "fetchInitAuthorizersFromAuthMatrix()",
      "path": [
        "maker-submit",
        "boa-auth-002",
        "authwf2010",
        "query",
        "ums"
      ],
      "node": "ums"
    },
    {
      "title": "建立 Master",
      "tech": "buildHbcTxnAuthQueueDtl()",
      "path": [
        "maker-submit",
        "boa-auth-002",
        "authwf2010",
        "pathLoop",
        "masterBuild"
      ],
      "node": "masterBuild"
    },
    {
      "title": "保存 Master",
      "tech": "Queue Master persistence · offset 331",
      "path": [
        "maker-submit",
        "boa-auth-002",
        "authwf2010",
        "pathLoop",
        "masterSave"
      ],
      "node": "masterSave"
    },
    {
      "title": "建立對應 Detail",
      "tech": "insertAuthorizersFromTransactionAuthMatrix()",
      "path": [
        "maker-submit",
        "boa-auth-002",
        "authwf2010",
        "pathLoop",
        "detailBuild"
      ],
      "node": "detailBuild"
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
      "node": "stageInfo"
    },
    {
      "title": "保存 Detail",
      "tech": "saveHbcTxnAuthQueueAuthrzDtl()",
      "path": [
        "maker-submit",
        "boa-auth-002",
        "authwf2010",
        "pathLoop",
        "detailBuild",
        "detailSave"
      ],
      "node": "detailSave"
    },
    {
      "title": "查找待核決工作",
      "tech": "Queue Search · My / Pool",
      "path": [
        "checker",
        "queue"
      ],
      "node": "checkerQueue"
    },
    {
      "title": "檢視核決交易",
      "tech": "BOA_AUTH_004",
      "path": [
        "checker",
        "view"
      ],
      "node": "checkerView"
    },
    {
      "title": "認領核決工作",
      "tech": "BOA_AUTH_007 · Claim",
      "path": [
        "checker",
        "claim"
      ],
      "node": "checkerClaim"
    },
    {
      "title": "提交 Approve",
      "tech": "POST /transaction/authorize",
      "path": [
        "checker",
        "approve"
      ],
      "node": "checkerApprove"
    },
    {
      "title": "準備交易模型",
      "tech": "BOA_EJ_006",
      "path": [
        "checker",
        "approve",
        "prepare"
      ],
      "node": "approvePrepare"
    },
    {
      "title": "讀取既有 EJ",
      "tech": "BOA_EJ_001",
      "path": [
        "checker",
        "approve",
        "fetch"
      ],
      "node": "approveFetch"
    },
    {
      "title": "驗證覆核資料（通過）",
      "tech": "BOA_REKEY_002",
      "path": [
        "checker",
        "approve",
        "rekey"
      ],
      "node": "approveRekey"
    },
    {
      "title": "識別核決動作",
      "tech": "BOA_EJ_019",
      "path": [
        "checker",
        "approve",
        "decide"
      ],
      "node": "approveDecide"
    },
    {
      "title": "判斷是否為最終核准",
      "tech": "BOA_AUTH_010",
      "path": [
        "checker",
        "approve",
        "completion"
      ],
      "node": "approveCheck"
    },
    {
      "title": "執行最終核准後續",
      "tech": "approvalCompleted=yes",
      "path": [
        "checker",
        "approve",
        "final"
      ],
      "node": "approveFinal"
    },
    {
      "title": "取得交易與核決上下文",
      "tech": "process_bar_033",
      "path": [
        "checker",
        "approve",
        "completion",
        "fetch"
      ],
      "node": "approveCheckFetch"
    },
    {
      "title": "檢查是否允許核決",
      "tech": "AuthorizationOperationAllowedCheckDecider",
      "path": [
        "checker",
        "approve",
        "completion",
        "allowed"
      ],
      "node": "approveCheckAllowed"
    },
    {
      "title": "計算剩餘核決要求",
      "tech": "getNextAuthorizerLevels()",
      "path": [
        "checker",
        "approve",
        "completion",
        "remaining"
      ],
      "node": "approveRemaining"
    },
    {
      "title": "回傳核決完成判斷",
      "tech": "authCompleted → approvalCompleted",
      "path": [
        "checker",
        "approve",
        "completion",
        "result"
      ],
      "node": "approveCheckResult"
    },
    {
      "title": "執行核准業務",
      "tech": "OPType 3",
      "path": [
        "checker",
        "approve",
        "final",
        "op3"
      ],
      "node": "approveOp3"
    },
    {
      "title": "取出核准服務結果",
      "tech": "OPType 10",
      "path": [
        "checker",
        "approve",
        "final",
        "op10"
      ],
      "node": "approveOp10"
    },
    {
      "title": "保存流程業務屬性",
      "tech": "BOA_BPM_009 · Save",
      "path": [
        "checker",
        "approve",
        "final",
        "save"
      ],
      "node": "approveSave"
    },
    {
      "title": "更新核決結果",
      "tech": "BOA_AUTH_008_2",
      "path": [
        "checker",
        "approve",
        "final",
        "bar-authorize"
      ],
      "node": "approveBar"
    },
    {
      "title": "檢查核准業務例外",
      "tech": "BOA_AUTH_003",
      "path": [
        "checker",
        "approve",
        "final",
        "exceptions"
      ],
      "node": "approveException"
    },
    {
      "title": "送出通知（無例外）",
      "tech": "BOA_USR_020",
      "path": [
        "checker",
        "approve",
        "final",
        "notify"
      ],
      "node": "approveNotify"
    }
  ]
});
