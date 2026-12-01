registerData("flows/maker-checker", {
  "title": "Maker／Checker 交易生命週期",
  "summary": "新交易 · 需核決 · 選定核決情境",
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
      "code": "核決情境",
      "decision": "authorizerAction"
    },
    {
      "id": "maker-rework",
      "node": "makerRework",
      "detail": "maker-rework",
      "when": {
        "authorizerAction": "sendBack"
      },
      "handoff": true,
      "code": "等待 Maker 主動接續"
    }
  ]
});
