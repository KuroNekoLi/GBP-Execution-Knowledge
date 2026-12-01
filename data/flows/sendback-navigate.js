registerData("flows/sendback-navigate", {
  "title": "將工作交還 Maker",
  "summary": "process_bar_018 及 User BPM v146 正常成功路徑；條件式 Claim 及 Task Complete，之後依 BPMN 選新工作。非逐筆 HTTP Trace。",
  "steps": [
    {
      "id": "find-task",
      "node": "sendBackFindTask"
    },
    {
      "id": "variables",
      "node": "sendBackVariables"
    },
    {
      "id": "complete",
      "node": "sendBackComplete"
    },
    {
      "id": "destination",
      "node": "sendBackDestination",
      "decision": "menuInitiation"
    },
    {
      "id": "capture",
      "node": "sendBackCapture",
      "when": {
        "menuInitiation": "yes"
      }
    },
    {
      "id": "initiate",
      "node": "sendBackInitiate",
      "when": {
        "menuInitiation": "no"
      }
    }
  ]
});
