registerData("flows/checker-completion", {
  "code": "BOA_AUTH_010",
  "title": "核決完成判斷",
  "summary": "一般交易 BB_0001 的業務核決判斷",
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
      "id": "remaining",
      "node": "approveRemaining"
    },
    {
      "id": "result",
      "node": "approveCheckResult",
      "decision": "approvalCompleted"
    }
  ]
});
