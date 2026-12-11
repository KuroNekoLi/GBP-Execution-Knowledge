registerData("flows/checker-approve", {
  "code": "Authorize · v187",
  "title": "Checker 核決服務",
  "summary": "多路徑靜態投影：選擇只改變高亮；不同 End 與條件分別保留。詳見來源。",
  "steps": [
    {
      "id": "prepare",
      "node": "approvePrepare",
      "shared": "boa-ej-006"
    },
    {
      "id": "fetch",
      "node": "approveFetch",
      "code": "BOA_EJ_001 · Action 6115 → EJ7000",
      "shared": "boa-ej-001"
    },
    {
      "id": "rekey",
      "node": "approveRekey",
      "title": "驗證覆核資料"
    },
    {
      "id": "rekey-gate",
      "node": "authRekeyGate"
    },
    {
      "id": "rekey-end",
      "node": "authRekeyEnd"
    },
    {
      "id": "ej019",
      "node": "approveDecide"
    },
    {
      "id": "decide",
      "node": "authActionGate"
    },
    {
      "id": "completion",
      "node": "approveCheck",
      "detail": "checker-completion",
      "code": "BOA_AUTH_010 · Action 6141 → process_bar_033"
    },
    {
      "id": "completion-gate",
      "node": "authCompletionGate"
    },
    {
      "id": "final",
      "node": "approveFinal",
      "detail": "checker-final",
      "code": "yes · OP3 → OP10 → BPM009 → AUTH008"
    },
    {
      "id": "partial",
      "node": "approvePartial",
      "detail": "checker-partial",
      "code": "no · AUTH008_1 → BAR_USR_017"
    },
    {
      "id": "sendback",
      "node": "sendBackRoute",
      "detail": "checker-sendback",
      "code": "OP5 → AUTH008_1 → BPM008"
    },
    {
      "id": "reject",
      "node": "rejectRoute",
      "detail": "checker-reject",
      "code": "OP4 → AUTH008_1"
    }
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
        "rekey"
      ],
      [
        "rekey",
        "rekey-gate"
      ],
      [
        "rekey-gate",
        "rekey-end",
        "no"
      ],
      [
        "rekey-gate",
        "ej019",
        "yes"
      ],
      [
        "ej019",
        "decide"
      ],
      [
        "decide",
        "completion",
        "approve"
      ],
      [
        "decide",
        "sendback",
        "sendBack"
      ],
      [
        "decide",
        "reject",
        "reject"
      ],
      [
        "completion",
        "completion-gate"
      ],
      [
        "completion-gate",
        "final",
        "yes"
      ],
      [
        "completion-gate",
        "partial",
        "no"
      ]
    ],
    "gates": {
      "rekey-gate": {
        "key": "rekeyValidated",
        "default": "yes",
        "values": [
          "yes",
          "no"
        ],
        "axis": "rekeyValidated"
      },
      "decide": {
        "key": "authorizerAction",
        "default": "approve",
        "values": [
          "approve",
          "reject",
          "sendBack"
        ],
        "axis": "authorizerAction"
      },
      "completion-gate": {
        "key": "approvalCompleted",
        "default": "yes",
        "values": [
          "yes",
          "no",
          "unknown"
        ],
        "axis": "approvalCompleted"
      }
    },
    "returns": [
      "sendback"
    ]
  }
});
