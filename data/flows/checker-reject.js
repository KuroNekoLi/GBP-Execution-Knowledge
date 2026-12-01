registerData("flows/checker-reject", {
  "title": "拒絕交易",
  "summary": "v187 正常 Reject；無 AUTH010、無明示 Navigate。BAR 細節在 Phase 06 補充。",
  "steps": [
    {
      "id": "op4",
      "node": "rejectOp"
    },
    {
      "id": "bar-authorize",
      "node": "authorizeReject"
    },
    {
      "id": "followup",
      "node": "notifyNonSendBack"
    },
    {
      "id": "notify",
      "node": "notifyCommon"
    }
  ]
});
