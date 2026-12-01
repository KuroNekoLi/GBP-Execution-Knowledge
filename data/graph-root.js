registerData("graph-root", {
  "root": "maker-checker",
  "title": "GBP 執行流程知識庫",
  "references": [
    "lifecycleReview",
    "root",
    "confirm",
    "convert",
    "persist",
    "join",
    "evidence",
    "checkerApprove",
    "approveCheck",
    "approveFinal",
    "approveSave",
    "matrix",
    "slab",
    "response"
  ],
  "review": "lifecycleReview",
  "defaultScenario": "approve-yes",
  "scenarios": [
    {
      "id": "approve-yes",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "yes"
      },
      "label": "Approve｜最終核准",
      "scope": "v187 · rekey 通過 · approvalCompleted=yes · 無例外"
    },
    {
      "id": "approve-no",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "no"
      },
      "label": "Approve｜尚未滿足",
      "scope": "v187 · rekey 通過 · approvalCompleted=no"
    },
    {
      "id": "approve-unknown",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "unknown"
      },
      "label": "Approve｜結果待查",
      "scope": "預判結果缺失／未驗證；圖停在判斷點，不當作 no"
    },
    {
      "id": "sendback",
      "values": {
        "authorizerAction": "sendBack",
        "approvalCompleted": "n/a"
      },
      "label": "Send Back｜退回",
      "scope": "v187 · rekey 通過 · OP5 → AUTH008 → Navigate"
    },
    {
      "id": "reject",
      "values": {
        "authorizerAction": "reject",
        "approvalCompleted": "n/a"
      },
      "label": "Reject｜拒絕",
      "scope": "v187 · rekey 通過 · OP4 → AUTH008 → 通知"
    }
  ]
});
