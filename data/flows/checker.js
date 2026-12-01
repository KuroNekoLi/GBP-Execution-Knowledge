registerData("flows/checker", {
  "title": "Checker 核決",
  "summary": "找工作 → 檢視 → 依情境認領 → 提交核決",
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
    },
    {
      "id": "approve",
      "node": "checkerApprove",
      "detail": "checker-approve"
    }
  ]
});
