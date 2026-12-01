registerData("flows/checker-partial", {
  "title": "本次核決（尚未滿足整體要求）",
  "summary": "v187 正常 no 分支；不進 OP3／OP10／Save，無明示 Navigate。",
  "steps": [
    {
      "id": "bar-authorize",
      "node": "authorizePartial"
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
