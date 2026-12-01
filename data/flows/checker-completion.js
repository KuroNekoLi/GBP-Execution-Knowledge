registerData("flows/checker-completion", {
  "code": "BOA_AUTH_010",
  "title": "核決完成判斷",
  "summary": "AUTH010 的正常 BB_0001 預判主線：允許操作 → 一般核決類型 → 運算 → BAR 整體完成判斷 → 回傳並由 BFF 分流。不是實際核決寫入；例外核決類型及錯誤另處理。",
  "steps": [
    {
      "id": "fetch",
      "node": "approveCheckFetch"
    },
    {
      "id": "allowed",
      "node": "approveCheckAllowed"
    },
    {
      "id": "type",
      "node": "approveCheckType"
    },
    {
      "id": "remaining",
      "node": "approveRemaining",
      "detail": "checker-remaining"
    },
    {
      "id": "overall",
      "node": "approveOverall"
    },
    {
      "id": "bar-response",
      "node": "approveBarResponse"
    },
    {
      "id": "result",
      "node": "approveCheckResult",
      "decision": "approvalCompleted"
    }
  ]
});
