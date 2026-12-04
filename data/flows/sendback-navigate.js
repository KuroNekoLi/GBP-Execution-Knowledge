registerData("flows/sendback-navigate", {
  "title": "將工作交還 Maker",
  "summary": "多路徑靜態投影：選擇只改變高亮；不同 End 與條件分別保留。詳見來源。",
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
      "node": "sendBackDestination"
    },
    {
      "id": "capture",
      "node": "sendBackCapture"
    },
    {
      "id": "initiate",
      "node": "sendBackInitiate"
    }
  ],
  "routes": {
    "entry": "find-task",
    "edges": [
      [
        "find-task",
        "variables"
      ],
      [
        "variables",
        "complete"
      ],
      [
        "complete",
        "destination"
      ],
      [
        "destination",
        "capture",
        "yes"
      ],
      [
        "destination",
        "initiate",
        "no"
      ]
    ],
    "gates": {
      "destination": {
        "key": "menuInitiation",
        "default": "yes",
        "values": [
          "yes",
          "no"
        ],
        "axis": "menuInitiation"
      }
    },
    "returns": [
      "capture",
      "initiate"
    ]
  }
});
