registerData("flows/checker-remaining", {
  "title": "計算目前及後續核決要求",
  "summary": "BAR 取 Queue 運算列並組裝請求，UMS 按 Matrix 計算。Stage／Path 為運算概念分解，不是額外 REST；後續階段查詢依條件。",
  "steps": [
    {
      "id": "queue-input",
      "node": "approveQueueInput"
    },
    {
      "id": "stage",
      "node": "approveStageCalc"
    },
    {
      "id": "path",
      "node": "approvePathCalc"
    }
  ]
});
