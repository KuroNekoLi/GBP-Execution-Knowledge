registerData("nodes/lifecycle", {
  "makerLifecycle": {
    "title": "Maker 建立交易",
    "desc": "選取新交易的正常路徑：建立流程與交易、填寫表單，依 BPMN 導航至確認位置。",
    "children": [],
    "relation": "data",
    "related": [
      "makerInitialize",
      "makerForm",
      "makerSummary",
      "confirm",
      "architectureRoles",
      "fourEye"
    ]
  },
  "makerInitialize": {
    "title": "初始化交易與流程",
    "desc": "新交易時建立或定位 Process Instance 與初始 Task；前端操作及實際入口依配置。",
    "children": [],
    "relation": "data",
    "related": [
      "v2EntryAtlas"
    ]
  },
  "makerForm": {
    "title": "填寫與保存交易資料",
    "desc": "在 Maker 工作中填寫表單；Save 是可選操作，Navigate 亦可保存 EJ 資料。",
    "children": [],
    "relation": "data",
    "related": []
  },
  "makerSummary": {
    "title": "進入交易確認",
    "desc": "依 BPMN Navigate 完成目前 Task，進入 summary；確認內容後才能執行 Confirm。",
    "children": [],
    "relation": "data",
    "related": [
      "confirm"
    ]
  },
  "lifecycleReview": {
    "title": "觀察交易與流程結果",
    "desc": "檢視同一筆交易的 Queue、EJ 與 User BPM，分別回答核決結果、業務狀態、流程位置。這是研究檢視，不是系統額外執行步驟。",
    "children": [],
    "relation": "data",
    "related": [
      "approveFinal",
      "approveSave",
      "checkerClaim",
      "navigate",
      "sendBackRoute",
      "rejectRoute",
      "approvePartial",
      "reject2686",
      "rejectCompare",
      "architectureRoles",
      "fourEye"
    ]
  },
  "architectureRoles": {
    "title": "Authorization Matrix 與 User BPM 如何協作？",
    "desc": "Matrix 定政策；Queue 管核決工作；EJ 保存交易資料與業務狀態；User BPM 管持久化流程位置。BFF Service BPM 與 BAR Services 協調兩次交接：Maker 送審及 Checker 決策。四種責任並非四個依序執行的服務。",
    "children": [],
    "relation": "data",
    "related": [
      "matrix",
      "convert",
      "navigate",
      "checkerApprove",
      "lifecycleReview",
      "v2Architecture"
    ]
  },
  "fourEye": {
    "title": "4-Eye 與 N-Step 的差異",
    "desc": "4-Eye 是一位 Maker 加一位獨立 Checker 的核決要求；N-Step 描述流程及操作位置數量。可有多位候選 Checker，但本例只需其中一位。",
    "children": [],
    "relation": "data",
    "related": [
      "matrix",
      "checkerQueue",
      "sendBackRound",
      "architectureRoles"
    ]
  }
});
