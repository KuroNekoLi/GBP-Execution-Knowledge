registerData("flows/checker", {
  "title": "Checker 接手交易",
  "summary": "查找 → 檢視 → 依情境認領；此處尚未提交核決。",
  "steps": [
    {
      "id": "queue",
      "node": "checkerQueue"
    },
    {
      "id": "view",
      "node": "checkerView"
    },
    {
      "id": "claim",
      "node": "checkerClaim"
    }
  ]
});
