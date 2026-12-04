registerData("flows/maker-checker", {
  "title": "Maker／Checker 交易生命週期",
  "summary": "需核決的成功教學情境；預設新交易 OP1，亦可選退回重送 OP6；各 API 版本獨立選擇。",
  "steps": [
    {
      "id": "maker-create",
      "node": "makerLifecycle",
      "detail": "initialize-entry",
      "title": "Maker 建立交易",
      "decision": "initializeApi",
      "code": "6037 / 100000 · API 入口選擇"
    },
    {
      "id": "maker-submit",
      "node": "confirm",
      "detail": "confirm-entry",
      "title": "Maker 交易送審",
      "decision": "confirmApi",
      "code": "6038 / 100030 · API 入口選擇"
    },
    {
      "id": "checker",
      "node": "checker",
      "detail": "checker",
      "title": "Checker 接手交易",
      "code": "僅 authorizationRequired = yes"
    },
    {
      "id": "authorize",
      "node": "checkerApprove",
      "detail": "authorize-entry",
      "title": "Checker 執行核決",
      "code": "6039 / 6097 · API 入口選擇",
      "decision": "authorizeApi"
    },
    {
      "id": "maker-rework",
      "node": "makerRework",
      "detail": "maker-rework",
      "when": {
        "authorizerAction": "sendBack",
        "authorizeApi": "6039"
      },
      "handoff": true,
      "code": "等待 Maker 主動接續"
    }
  ]
});
