registerData("flows/checker-approve", {
  "code": "Authorize · v187",
  "title": "Checker Approve",
  "summary": "BFF V1 v187 · 歷史編排 · 所選路徑為最終核准無業務例外",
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
      "node": "approveDecide"
    },
    {
      "id": "completion",
      "node": "approveCheck",
      "detail": "checker-completion"
    },
    {
      "id": "final",
      "node": "approveFinal",
      "detail": "checker-final"
    }
  ]
});
