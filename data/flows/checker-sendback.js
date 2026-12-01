registerData("flows/checker-sendback", {
  "title": "退回 Maker",
  "summary": "v187：保存退回結果，再明示 Navigate，後續通知。Maker 接續是下一次人工作業，不是本次 Checker 請求自動執行。",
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
      "node": "sendBackNavigate",
      "detail": "sendback-navigate"
    },
    {
      "id": "notify",
      "node": "notifyCommon"
    }
  ]
});
