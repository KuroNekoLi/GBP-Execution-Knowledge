registerData("flows/confirm-op10", {
  "title": "Confirm · 100030",
  "summary": "多路徑靜態投影：選擇只改變高亮；不同 End 與條件分別保留。詳見來源。",
  "steps": [
    {
      "id": "prepare",
      "node": "confirmPrepare",
      "shared": "boa-ej-006"
    },
    {
      "id": "fetch",
      "node": "confirmFetch",
      "shared": "boa-ej-001"
    },
    {
      "id": "rules",
      "node": "confirmRules"
    },
    {
      "id": "rules-gate",
      "node": "saveConfirmSkipRules",
      "code": "exceptionRaised · YES / NO",
      "title": "前置業務例外判斷"
    },
    {
      "id": "need",
      "node": "need",
      "code": "BOA_AUTH_001 · Action 6126 → process_bar_023",
      "shared": "boa-auth-001"
    },
    {
      "id": "auth-gate",
      "node": "confirmAuthGate",
      "code": "authorizationRequired · YES / NO"
    },
    {
      "id": "ej20",
      "node": "ej20",
      "code": "BOA_EJ_020"
    },
    {
      "id": "sendback-gate",
      "node": "saveConfirmSendGate",
      "code": "sendBackAction · 3 條條件"
    },
    {
      "id": "op1",
      "node": "confirmCreateOp",
      "code": "OP1 · 100030 / TXN_CODE / OP1"
    },
    {
      "id": "auth003",
      "node": "confirmCheckException"
    },
    {
      "id": "exception-gate",
      "node": "confirmExceptionGate",
      "code": "exceptionRaised · YES / NO",
      "title": "需核決 Create 有例外？"
    },
    {
      "id": "boa-auth-002",
      "node": "bff",
      "title": "建立核決工作",
      "detail": "boa-auth-002",
      "code": "BOA_AUTH_002 · Action 6122 → process_BAR_011",
      "shared": "boa-auth-002"
    },
    {
      "id": "no-op1",
      "node": "confirmNoCreate",
      "code": "OP1 · 100030 / TXN_CODE / OP1"
    },
    {
      "id": "no-auth003",
      "node": "confirmNoCheck"
    },
    {
      "id": "no-create-gate",
      "node": "confirmNoFirstGate",
      "code": "exceptionRaised · YES / NO",
      "title": "免核決 Create 有例外？"
    },
    {
      "id": "no-op3",
      "node": "confirmNoApproval",
      "code": "OP3 · 100030 / TXN_CODE / OP3"
    },
    {
      "id": "no-auth003-1",
      "node": "confirmNoCheck2"
    },
    {
      "id": "no-approval-gate",
      "node": "confirmNoSecondGate",
      "code": "exceptionRaised · YES / NO",
      "title": "免核決 Approval 有例外？"
    },
    {
      "id": "boa-bpm-008",
      "node": "navigate",
      "title": "推進 User BPM（共用匯流）",
      "code": "BOA_BPM_008 · Action 6099 → process_bar_018",
      "shared": "boa-bpm-008"
    },
    {
      "id": "notify-list",
      "node": "confirmNotifyList"
    },
    {
      "id": "notify",
      "node": "confirmNotify"
    },
    {
      "id": "end",
      "node": "confirmEnd"
    },
    {
      "id": "op8",
      "node": "confirmRuleOp",
      "code": "OP8 · 100030 / TXN_CODE / OP8",
      "title": "未配置 Mapping · 業務規則 OP8"
    },
    {
      "id": "ej026",
      "node": "confirmBizCheck"
    },
    {
      "id": "biz-gate",
      "node": "confirmBizGate",
      "code": "bizExceptionRaised · YES / NO",
      "title": "規則評估有例外？"
    },
    {
      "id": "put",
      "node": "put",
      "code": "OP6 · 100030 / TXN_CODE / OP6",
      "title": "未配置 Mapping · 退回重送 OP6"
    },
    {
      "id": "exception-ej",
      "node": "confirmExceptionEJ"
    },
    {
      "id": "exception-end",
      "node": "confirmExceptionEnd"
    }
  ],
  "context": [
    "confirmOracleFull",
    "saveConfirmMappingInventory",
    "confirmOtherBranches",
    "confirmExistingException"
  ],
  "routes": {
    "entry": "prepare",
    "edges": [
      [
        "prepare",
        "fetch"
      ],
      [
        "fetch",
        "rules"
      ],
      [
        "rules",
        "rules-gate"
      ],
      [
        "rules-gate",
        "op8",
        "no"
      ],
      [
        "rules-gate",
        "need",
        "yes"
      ],
      [
        "op8",
        "ej026"
      ],
      [
        "ej026",
        "biz-gate"
      ],
      [
        "biz-gate",
        "need",
        "no"
      ],
      [
        "biz-gate",
        "exception-ej",
        "yes"
      ],
      [
        "need",
        "auth-gate"
      ],
      [
        "auth-gate",
        "ej20",
        "yes"
      ],
      [
        "auth-gate",
        "no-op1",
        "no"
      ],
      [
        "ej20",
        "sendback-gate"
      ],
      [
        "sendback-gate",
        "put",
        "put"
      ],
      [
        "sendback-gate",
        "op1",
        "create"
      ],
      [
        "sendback-gate",
        "boa-auth-002",
        "existingException"
      ],
      [
        "put",
        "boa-auth-002"
      ],
      [
        "op1",
        "auth003"
      ],
      [
        "auth003",
        "exception-gate"
      ],
      [
        "exception-gate",
        "boa-auth-002",
        "no"
      ],
      [
        "exception-gate",
        "exception-ej",
        "yes"
      ],
      [
        "boa-auth-002",
        "boa-bpm-008"
      ],
      [
        "no-op1",
        "no-auth003"
      ],
      [
        "no-auth003",
        "no-create-gate"
      ],
      [
        "no-create-gate",
        "no-op3",
        "no"
      ],
      [
        "no-create-gate",
        "exception-ej",
        "yes"
      ],
      [
        "no-op3",
        "no-auth003-1"
      ],
      [
        "no-auth003-1",
        "no-approval-gate"
      ],
      [
        "no-approval-gate",
        "boa-bpm-008",
        "no"
      ],
      [
        "no-approval-gate",
        "exception-ej",
        "yes"
      ],
      [
        "exception-ej",
        "exception-end"
      ],
      [
        "boa-bpm-008",
        "notify-list"
      ],
      [
        "notify-list",
        "notify"
      ],
      [
        "notify",
        "end"
      ]
    ],
    "gates": {
      "rules-gate": {
        "key": "exceptionRaised",
        "default": "yes",
        "values": [
          "yes",
          "no"
        ]
      },
      "biz-gate": {
        "key": "bizExceptionRaised",
        "default": "no",
        "values": [
          "yes",
          "no"
        ]
      },
      "auth-gate": {
        "key": "authorizationRequired",
        "default": "yes",
        "values": [
          "yes",
          "no"
        ],
        "axis": "authorizationRequired"
      },
      "sendback-gate": {
        "key": "sendBackAction",
        "default": "create",
        "values": [
          "put",
          "create",
          "existingException"
        ],
        "axis": "confirmRoute"
      },
      "exception-gate": {
        "key": "exceptionRaised",
        "default": "no",
        "values": [
          "yes",
          "no"
        ]
      },
      "no-create-gate": {
        "key": "exceptionRaised",
        "default": "no",
        "values": [
          "yes",
          "no"
        ]
      },
      "no-approval-gate": {
        "key": "exceptionRaised",
        "default": "no",
        "values": [
          "yes",
          "no"
        ]
      }
    },
    "returns": [
      "end",
      "exception-end"
    ]
  }
});
