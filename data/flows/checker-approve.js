registerData("flows/checker-approve", {
  "code": "Authorize · v187",
  "title": "Checker 核決服務",
  "summary": "BFF v187 歷史編排；依所選 authorizerAction 與 approvalCompleted 顯示單一路徑。",
  "steps": [
    {
      "id": "prepare",
      "node": "approvePrepare"
    },
    {
      "id": "fetch",
      "node": "approveFetch"
    },
    {
      "id": "rekey",
      "node": "approveRekey",
      "title": "驗證覆核資料（通過）"
    },
    {
      "id": "decide",
      "node": "approveDecide",
      "decision": "authorizerAction"
    },
    {
      "id": "completion",
      "node": "approveCheck",
      "detail": "checker-completion",
      "when": {
        "authorizerAction": "approve"
      }
    },
    {
      "id": "final",
      "node": "approveFinal",
      "detail": "checker-final",
      "when": {
        "authorizerAction": "approve",
        "approvalCompleted": "yes"
      }
    },
    {
      "id": "partial",
      "node": "approvePartial",
      "detail": "checker-partial",
      "when": {
        "authorizerAction": "approve",
        "approvalCompleted": "no"
      }
    },
    {
      "id": "sendback",
      "node": "sendBackRoute",
      "detail": "checker-sendback",
      "when": {
        "authorizerAction": "sendBack"
      }
    },
    {
      "id": "reject",
      "node": "rejectRoute",
      "detail": "checker-reject",
      "when": {
        "authorizerAction": "reject"
      }
    }
  ]
});
