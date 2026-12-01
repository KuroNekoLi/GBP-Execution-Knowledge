registerData("flows/checker-sendback", {
  "title": "退回 Maker",
  "summary": "v187 正常 Send Back；退回後的人工作業與重新送審在 Phase 05 補充。",
  "steps": [
    {
      "id": "op5",
      "node": "sendBackOp"
    },
    {
      "id": "bar-authorize",
      "node": "authorizeSendBack"
    },
    {
      "id": "navigate",
      "node": "sendBackNavigate"
    },
    {
      "id": "notify",
      "node": "notifyCommon"
    }
  ]
});
