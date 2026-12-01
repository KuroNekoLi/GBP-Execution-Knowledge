registerData("flows/maker-checker", {
  "title": "Maker／Checker 交易生命週期",
  "summary": "需核決 · Approve 最終核准無例外路徑",
  "steps": [
    {
      "id": "maker-submit",
      "node": "confirm",
      "detail": "confirm",
      "title": "Maker 交易送審"
    },
    {
      "id": "checker",
      "node": "checker",
      "detail": "checker",
      "title": "Checker 核決"
    }
  ]
});
