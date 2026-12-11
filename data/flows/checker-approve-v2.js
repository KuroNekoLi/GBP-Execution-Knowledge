registerData("flows/checker-approve-v2", {
  "title": "Authorize V2 · 6097",
  "code": "BOA_UTLC_SRVC_PRCSS_003_v2",
  "summary": "多路徑靜態投影：選擇只改變高亮；不同 End 與條件分別保留。詳見來源。",
  "context": [
    "v2Authorize",
    "authOpDispatch",
    "authNavigateV2"
  ],
  "steps": [
    {
      "id": "prepare",
      "node": "authV2Prepare",
      "shared": "boa-ej-006"
    },
    {
      "id": "fetch",
      "node": "authV2Fetch",
      "shared": "boa-ej-001"
    },
    {
      "id": "rekey",
      "node": "authV2Rekey"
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
      "node": "authV2Resolver"
    },
    {
      "id": "decide",
      "node": "authActionGate"
    },
    {
      "id": "completion",
      "node": "authV2Check"
    },
    {
      "id": "completion-gate",
      "node": "authCompletionGate"
    },
    {
      "id": "op3",
      "node": "authV2Op3"
    },
    {
      "id": "auth008-2",
      "node": "authV2Auth2"
    },
    {
      "id": "auth003",
      "node": "authV2Exception"
    },
    {
      "id": "exceptions",
      "node": "authExceptionGate"
    },
    {
      "id": "notify-maker",
      "node": "authV2NotifyMaker"
    },
    {
      "id": "exception-auth",
      "node": "authV2ExceptionAuth"
    },
    {
      "id": "exception-ej",
      "node": "authV2ExceptionEJ"
    },
    {
      "id": "end-no-exception",
      "node": "authEnd"
    },
    {
      "id": "end-exception",
      "node": "authEnd"
    },
    {
      "id": "partial-auth008-1",
      "node": "authV2Auth1"
    },
    {
      "id": "partial-gate",
      "node": "authSendBackGate"
    },
    {
      "id": "partial-approvers",
      "node": "authV2NotifyApprovers"
    },
    {
      "id": "partial-notify",
      "node": "authV2NotifyCommon"
    },
    {
      "id": "partial-end",
      "node": "authEnd"
    },
    {
      "id": "sendback-op",
      "node": "authV2Op5"
    },
    {
      "id": "sendback-auth008-1",
      "node": "authV2Auth1"
    },
    {
      "id": "sendback-gate",
      "node": "authSendBackGate"
    },
    {
      "id": "sendback-navigate",
      "node": "authNavigateV2"
    },
    {
      "id": "sendback-notify-gate",
      "node": "authAfterNavigateGate"
    },
    {
      "id": "sendback-notify",
      "node": "authV2NotifyCommon"
    },
    {
      "id": "sendback-end",
      "node": "authEnd"
    },
    {
      "id": "reject-op",
      "node": "authV2Op4"
    },
    {
      "id": "reject-auth008-1",
      "node": "authV2Auth1"
    },
    {
      "id": "reject-gate",
      "node": "authSendBackGate"
    },
    {
      "id": "reject-approvers",
      "node": "authV2NotifyApprovers"
    },
    {
      "id": "reject-notify",
      "node": "authV2NotifyCommon"
    },
    {
      "id": "reject-end",
      "node": "authEnd"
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
        "sendback-op",
        "sendBack"
      ],
      [
        "decide",
        "reject-op",
        "reject"
      ],
      [
        "completion",
        "completion-gate"
      ],
      [
        "completion-gate",
        "op3",
        "yes"
      ],
      [
        "completion-gate",
        "partial-auth008-1",
        "no"
      ],
      [
        "op3",
        "auth008-2"
      ],
      [
        "auth008-2",
        "auth003"
      ],
      [
        "auth003",
        "exceptions"
      ],
      [
        "exceptions",
        "notify-maker",
        "no"
      ],
      [
        "exceptions",
        "exception-auth",
        "yes"
      ],
      [
        "notify-maker",
        "end-no-exception"
      ],
      [
        "exception-auth",
        "exception-ej"
      ],
      [
        "exception-ej",
        "end-exception"
      ],
      [
        "partial-auth008-1",
        "partial-gate"
      ],
      [
        "partial-gate",
        "partial-approvers"
      ],
      [
        "partial-approvers",
        "partial-notify"
      ],
      [
        "partial-notify",
        "partial-end"
      ],
      [
        "sendback-op",
        "sendback-auth008-1"
      ],
      [
        "sendback-auth008-1",
        "sendback-gate"
      ],
      [
        "sendback-gate",
        "sendback-navigate"
      ],
      [
        "sendback-navigate",
        "sendback-notify-gate"
      ],
      [
        "sendback-notify-gate",
        "sendback-notify"
      ],
      [
        "sendback-notify",
        "sendback-end"
      ],
      [
        "reject-op",
        "reject-auth008-1"
      ],
      [
        "reject-auth008-1",
        "reject-gate"
      ],
      [
        "reject-gate",
        "reject-approvers"
      ],
      [
        "reject-approvers",
        "reject-notify"
      ],
      [
        "reject-notify",
        "reject-end"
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
      },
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
