registerData("flows/checker-final", {
  "code": "approvalCompleted=yes",
  "title": "最終核准後續",
  "summary": "多路徑靜態投影：選擇只改變高亮；不同 End 與條件分別保留。詳見來源。",
  "steps": [
    {
      "id": "op3",
      "node": "approveOp3",
      "code": "OP3 · 6039 / TXN_CODE / OP3"
    },
    {
      "id": "op10",
      "node": "approveOp10",
      "code": "OP10 · 6039 / TXN_CODE / OP10"
    },
    {
      "id": "save",
      "node": "approveSave",
      "code": "BOA_BPM_009 · Action 6101 → process_bar_020",
      "shared": "boa-bpm-009"
    },
    {
      "id": "bar-authorize",
      "node": "approveBar",
      "code": "BOA_AUTH_008_2 · BAR Stack 3"
    },
    {
      "id": "auth003",
      "node": "approveException"
    },
    {
      "id": "exceptions",
      "node": "authExceptionGate"
    },
    {
      "id": "notify",
      "node": "approveNotify"
    },
    {
      "id": "exception-auth",
      "node": "approveExceptionAuth"
    },
    {
      "id": "exception-ej",
      "node": "approveExceptionEJ"
    },
    {
      "id": "end-no",
      "node": "authEnd"
    },
    {
      "id": "end-yes",
      "node": "authEnd"
    }
  ],
  "routes": {
    "entry": "op3",
    "edges": [
      [
        "op3",
        "op10"
      ],
      [
        "op10",
        "save"
      ],
      [
        "save",
        "bar-authorize"
      ],
      [
        "bar-authorize",
        "auth003"
      ],
      [
        "auth003",
        "exceptions"
      ],
      [
        "exceptions",
        "notify",
        "no"
      ],
      [
        "exceptions",
        "exception-auth",
        "yes"
      ],
      [
        "notify",
        "end-no"
      ],
      [
        "exception-auth",
        "exception-ej"
      ],
      [
        "exception-ej",
        "end-yes"
      ]
    ],
    "gates": {
      "exceptions": {
        "key": "exceptionRaised",
        "default": "no",
        "values": [
          "yes",
          "no",
          "unknown"
        ],
        "axis": "exceptionRaised"
      }
    },
    "returns": []
  }
});
