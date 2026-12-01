registerData("flows/maker-checker", {
  "title": "Maker／Checker 交易生命週期",
  "summary": "新交易 · 需核決 · 最終 Approve 無例外（選定路徑）",
  "steps": [
    {
      "id": "maker-create",
      "node": "makerLifecycle",
      "detail": "maker-create",
      "title": "Maker 建立交易"
    },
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
      "title": "Checker 接手交易"
    },
    {
      "id": "authorize",
      "node": "checkerApprove",
      "detail": "checker-approve",
      "title": "Checker 執行核決",
      "code": "所選情境：最終 Approve"
    }
  ]
});
