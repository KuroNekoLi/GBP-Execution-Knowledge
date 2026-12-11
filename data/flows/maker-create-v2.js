registerData("flows/maker-create-v2", {
  "title": "Initialize V2 · 100000",
  "summary": "多路徑靜態投影：選擇只改變高亮；不同 End 與條件分別保留。詳見來源。",
  "steps": [
    {
      "id": "prepare",
      "node": "initPrepare",
      "shared": "boa-ej-006"
    },
    {
      "id": "type",
      "node": "initType"
    },
    {
      "id": "financial",
      "node": "initFinancial",
      "code": "financial · YES / NO",
      "title": "是否為金融交易？"
    },
    {
      "id": "need",
      "node": "initNeed",
      "shared": "boa-auth-001"
    },
    {
      "id": "menu",
      "node": "initMenu"
    },
    {
      "id": "menu-gate",
      "node": "initMenuGate",
      "code": "menuInitiation · YES / NO",
      "title": "是否從選單初始化？"
    },
    {
      "id": "send-init",
      "node": "initSend"
    },
    {
      "id": "send-init-gate",
      "node": "initSendGate",
      "code": "sendIntiated · YES / NO",
      "title": "是否已退回初始化？"
    },
    {
      "id": "pre-op1",
      "node": "initPreOp"
    },
    {
      "id": "initialize",
      "node": "initBar"
    },
    {
      "id": "screen",
      "node": "initScreenV2"
    },
    {
      "id": "confirm-gate",
      "node": "initConfirmGate",
      "code": "confirmRequired · YES / NO",
      "title": "是否需要確認畫面？"
    },
    {
      "id": "end",
      "node": "initEnd"
    },
    {
      "id": "limit",
      "node": "initLimit"
    },
    {
      "id": "limit-gate",
      "node": "initLimitGate",
      "code": "inLimit · YES / NO"
    },
    {
      "id": "limit-end",
      "node": "initLimitEnd"
    },
    {
      "id": "navigate-existing",
      "node": "initNavigate",
      "shared": "boa-bpm-008"
    },
    {
      "id": "navigate-end",
      "node": "initNavigateEnd"
    },
    {
      "id": "auth-gate",
      "node": "initAuthGate",
      "code": "authorizationRequired · YES / NO"
    },
    {
      "id": "no-op1",
      "node": "initDirectOp1",
      "code": "OP1 · 100000 / TXN_CODE / OP1"
    },
    {
      "id": "no-auth003",
      "node": "initDirectCheck"
    },
    {
      "id": "no-create-gate",
      "node": "initExGate",
      "code": "exceptionRaised · YES / NO"
    },
    {
      "id": "no-op3",
      "node": "initDirectOp3",
      "code": "OP3 · 100000 / TXN_CODE / OP3"
    },
    {
      "id": "no-auth003-1",
      "node": "initDirectCheck2"
    },
    {
      "id": "no-approval-gate",
      "node": "initExGate",
      "code": "exceptionRaised · YES / NO"
    },
    {
      "id": "direct-end",
      "node": "initDirectEnd"
    },
    {
      "id": "ej20",
      "node": "initResolveSendBack",
      "code": "BOA_EJ_020"
    },
    {
      "id": "sendback-gate",
      "node": "initSendBackGate",
      "code": "sendBackAction · YES / NO"
    },
    {
      "id": "put",
      "node": "initQueueOp6",
      "code": "OP6 · 100000 / TXN_CODE / OP6"
    },
    {
      "id": "op1",
      "node": "initQueueOp1",
      "code": "OP1 · 100000 / TXN_CODE / OP1"
    },
    {
      "id": "auth003",
      "node": "initQueueCheck"
    },
    {
      "id": "exception-gate",
      "node": "initExGate",
      "code": "exceptionRaised · YES / NO"
    },
    {
      "id": "exception-ej",
      "node": "initExceptionEJ"
    },
    {
      "id": "boa-auth-002",
      "node": "bff",
      "code": "BOA_AUTH_002 · Action 6122 → process_BAR_011",
      "detail": "boa-auth-002",
      "shared": "boa-auth-002"
    },
    {
      "id": "notify-list",
      "node": "confirmNotifyList",
      "title": "Initialize · 取得待通知核決人"
    },
    {
      "id": "notify",
      "node": "confirmNotify",
      "title": "Initialize · 通知核決人"
    },
    {
      "id": "queue-end",
      "node": "initQueueEnd"
    }
  ],
  "context": [
    "v2Initialize",
    "makerForm",
    "makerSummary"
  ],
  "routes": {
    "entry": "prepare",
    "edges": [
      [
        "prepare",
        "type"
      ],
      [
        "type",
        "financial"
      ],
      [
        "financial",
        "limit",
        "yes"
      ],
      [
        "financial",
        "need",
        "no"
      ],
      [
        "limit",
        "limit-gate"
      ],
      [
        "limit-gate",
        "need",
        "yes"
      ],
      [
        "limit-gate",
        "limit-end",
        "no"
      ],
      [
        "need",
        "menu"
      ],
      [
        "menu",
        "menu-gate"
      ],
      [
        "menu-gate",
        "navigate-existing",
        "no"
      ],
      [
        "navigate-existing",
        "navigate-end"
      ],
      [
        "menu-gate",
        "send-init",
        "yes"
      ],
      [
        "send-init",
        "send-init-gate"
      ],
      [
        "send-init-gate",
        "pre-op1",
        "no"
      ],
      [
        "send-init-gate",
        "initialize",
        "yes"
      ],
      [
        "pre-op1",
        "initialize"
      ],
      [
        "initialize",
        "screen"
      ],
      [
        "screen",
        "confirm-gate"
      ],
      [
        "confirm-gate",
        "end",
        "yes"
      ],
      [
        "confirm-gate",
        "auth-gate",
        "no"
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
        "yes"
      ],
      [
        "sendback-gate",
        "op1",
        "no"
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
        "direct-end",
        "no"
      ],
      [
        "no-approval-gate",
        "exception-ej",
        "yes"
      ],
      [
        "exception-ej",
        "boa-auth-002"
      ],
      [
        "boa-auth-002",
        "notify-list"
      ],
      [
        "notify-list",
        "notify"
      ],
      [
        "notify",
        "queue-end"
      ]
    ],
    "gates": {
      "financial": {
        "key": "financial",
        "default": "no",
        "values": [
          "yes",
          "no"
        ]
      },
      "limit-gate": {
        "key": "inLimit",
        "default": "yes",
        "values": [
          "yes",
          "no"
        ]
      },
      "menu-gate": {
        "key": "menuInitiation",
        "default": "yes",
        "values": [
          "yes",
          "no"
        ]
      },
      "confirm-gate": {
        "key": "confirmRequired",
        "default": "yes",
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
        ]
      },
      "sendback-gate": {
        "key": "sendBackAction",
        "default": "no",
        "values": [
          "yes",
          "no"
        ]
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
      },
      "send-init-gate": {
        "key": "sendIntiated",
        "default": "no",
        "values": [
          "yes",
          "no"
        ]
      }
    },
    "returns": [
      "end"
    ]
  }
});
