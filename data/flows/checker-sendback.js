registerData("flows/checker-sendback", {
  "title": "退回 Maker",
  "summary": "v187：保存退回結果，再明示 Navigate，後續通知。Maker 接續是下一次人工作業，不是本次 Checker 請求自動執行。",
  "steps": [
    {
      "id": "op5",
      "node": "sendBackOp",
      "code": "OP5 · 6039 / TXN_CODE / OP5"
    },
    {
      "id": "bar-authorize",
      "node": "authorizeSendBack",
      "code": "BOA_AUTH_008_1 · BAR Stack 3"
    },
    {
      "id": "sendback-gate",
      "node": "authSendBackGate"
    },
    {
      "id": "navigate",
      "node": "sendBackNavigate",
      "detail": "sendback-navigate",
      "code": "BOA_BPM_008 · Action 6099 → process_bar_018",
      "shared": "boa-bpm-008"
    },
    {
      "id": "notify-gate",
      "node": "authAfterNavigateGate"
    },
    {
      "id": "notify",
      "node": "notifyCommon"
    },
    {
      "id": "end",
      "node": "authEnd"
    }
  ]
});
