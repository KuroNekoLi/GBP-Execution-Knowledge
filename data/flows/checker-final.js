registerData("flows/checker-final", {
  "code": "approvalCompleted=yes",
  "title": "最終核准後續",
  "summary": "v187 最終核准：AUTH003 的 exceptionRaised 決定通知或例外後續；待查僅停止展示。",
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
      "node": "approveException",
      "decision": "exceptionRaised"
    },
    {
      "id": "notify",
      "node": "approveNotify",
      "when": {
        "exceptionRaised": "no"
      }
    },
    {
      "id": "exception-auth",
      "node": "approveExceptionAuth",
      "when": {
        "exceptionRaised": "yes"
      }
    },
    {
      "id": "exception-ej",
      "node": "approveExceptionEJ",
      "when": {
        "exceptionRaised": "yes"
      }
    }
  ]
});
