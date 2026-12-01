registerData("flows/persist-detail", {
  "title": "Detail 建立",
  "steps": [
    {
      "id": "stageInfo",
      "node": "stageInfo"
    },
    {
      "id": "detailSave",
      "node": "detailSave",
      "title": "保存核決要求與狀態"
    }
  ],
  "context": [
    "detailRow",
    "action",
    "join"
  ]
});
