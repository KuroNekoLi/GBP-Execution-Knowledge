registerData("flows/checker-final", {
  "code": "approvalCompleted=yes",
  "title": "最終核准後續",
  "summary": "v187，僅顯示 approvalCompleted=yes 且 exceptionRaised=no 的路徑。",
  "steps": [
    {
      "id": "op3",
      "node": "approveOp3"
    },
    {
      "id": "op10",
      "node": "approveOp10"
    },
    {
      "id": "save",
      "node": "approveSave"
    },
    {
      "id": "bar-authorize",
      "node": "approveBar"
    },
    {
      "id": "exceptions",
      "node": "approveException"
    },
    {
      "id": "notify",
      "node": "approveNotify"
    }
  ]
});
