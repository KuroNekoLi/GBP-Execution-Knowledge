registerData("nodes/routing", {
  "approvePartial": {
    "title": "保存本次核決，等待後續核決要求",
    "desc": "正常 no 分支先執行 AUTH008_1，再走非 sendBack 後續及通知。",
    "children": [],
    "relation": "data",
    "related": [
      "approveDecide"
    ]
  },
  "sendBackRoute": {
    "title": "執行退回相關處理",
    "desc": "OP5 → AUTH008_1 保存退回結果 → BPM008 Navigate 交還工作 → BOA_USR_019。Maker 之後主動接續，並非本次 BFF 自動重送。",
    "children": [],
    "relation": "data",
    "related": [
      "approveDecide",
      "sendBackComplete",
      "makerRework",
      "sendBackRound"
    ]
  },
  "rejectRoute": {
    "title": "執行拒絕相關處理",
    "desc": "Checker 拒絕交易而非要求 Maker 修正。v187：OP4 → AUTH008_1 → BAR_USR_017 → BOA_USR_019。",
    "children": [],
    "relation": "data",
    "related": [
      "approveDecide",
      "authorizeReject",
      "reject2686",
      "rejectCompare"
    ]
  },
  "sendBackOp": {
    "title": "執行交易專屬退回操作",
    "desc": "BFF 選擇退回的交易專屬業務操作。",
    "children": [],
    "relation": "data",
    "related": [
      "authOpDispatch"
    ]
  },
  "rejectOp": {
    "title": "執行交易專屬拒絕操作",
    "desc": "BFF 選擇拒絕的交易專屬業務操作。",
    "children": [],
    "relation": "data",
    "related": [
      "authOpDispatch"
    ]
  },
  "authorizePartial": {
    "title": "處理本次核決結果",
    "desc": "共用核決 REST 服務處理本次 Approve。",
    "children": [],
    "relation": "data",
    "related": [
      "approveUpdateConcept",
      "approveBpmBoundary",
      "approveBar"
    ]
  },
  "authorizeSendBack": {
    "title": "處理退回核決結果",
    "desc": "共用核決 REST 服務處理 sendBack，正常後續導航另行執行。",
    "children": [],
    "relation": "data",
    "related": [
      "sendBackNavigate",
      "sendBackRound"
    ]
  },
  "authorizeReject": {
    "title": "處理拒絕核決結果",
    "desc": "共用 BAR 核決 REST 保存拒絕結果。讀取交易、通過檢核後更新核決工作；後續 EJ 與 BPM 操作依配置條件。",
    "children": [],
    "relation": "data",
    "related": [
      "rejectQueueUpdate",
      "rejectPost",
      "rejectBpmBoundary",
      "reject2686",
      "approveUpdateConcept"
    ]
  },
  "sendBackNavigate": {
    "title": "將流程交還 Maker",
    "desc": "BFF 發出 Navigate，BAR 在成功條件下定位、更新變數並完成舊 authorization Task，由 v146 BPMN 決定新 Maker Task。",
    "children": [],
    "relation": "data",
    "related": [
      "sendBackVariables",
      "sendBackComplete",
      "sendBackDestination",
      "makerRework"
    ]
  },
  "notifyNonSendBack": {
    "title": "執行非退回後續處理",
    "desc": "no／Reject 的非 sendBack 出口進入此節點。",
    "children": [],
    "relation": "data",
    "related": []
  },
  "notifyCommon": {
    "title": "執行後續通知並結束本次編排",
    "desc": "BFF 正常路徑最後一個服務，再抵達 BFF End。",
    "children": [],
    "relation": "data",
    "related": []
  }
});
