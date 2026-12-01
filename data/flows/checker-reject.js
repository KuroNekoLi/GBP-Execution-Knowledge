registerData("flows/checker-reject", {
  "title": "拒絕交易",
  "summary": "v187 正常 Reject：OP4 → AUTH008_1 → 非退回後續 → 通知。沒有 AUTH010 或明示 BPM008；BAR 內部選定 REST 成功且抵達 EJ 更新的概念路徑，非 2686 完整 Trace。",
  "steps": [
    {
      "id": "op4",
      "node": "rejectOp"
    },
    {
      "id": "bar-authorize",
      "node": "authorizeReject",
      "detail": "reject-bar"
    },
    {
      "id": "followup",
      "node": "notifyNonSendBack"
    },
    {
      "id": "notify",
      "node": "notifyCommon"
    }
  ],
  "context": [
    "reject2686",
    "rejectBpmBoundary",
    "rejectCompare"
  ]
});
