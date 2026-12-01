registerData("nodes/sendback", {
  "sendBackFindTask": {
    "title": "定位目前待核決工作",
    "desc": "依交易關聯、流程定義與目前工作點，查找既有 authorization Task。",
    "children": [],
    "relation": "data",
    "related": []
  },
  "sendBackVariables": {
    "title": "準備退回導航參數",
    "desc": "BFF 轉換請求；BAR 將導航需要的變數交給既有流程。",
    "children": [],
    "relation": "data",
    "related": []
  },
  "sendBackComplete": {
    "title": "完成舊 authorization Task",
    "desc": "BAR 在正常 Navigate 路徑依條件認領及驗證 Task，再執行 Complete，交由 BPMN 接續。",
    "children": [],
    "relation": "data",
    "related": [
      "checkerClaim",
      "sendBackDestination",
      "sendBackRound",
      "claimBoundary"
    ]
  },
  "sendBackDestination": {
    "title": "選擇退回的 Maker 工作點",
    "desc": "在 v146 authorization 完成且 authorizerAction=sendBack 後，依 menuInitiation 決定新工作。",
    "children": [],
    "relation": "data",
    "related": [
      "sendBackCapture",
      "sendBackInitiate"
    ]
  },
  "sendBackCapture": {
    "title": "建立新的 captureForm 工作",
    "desc": "v146 menuInitiation=yes 接續 captureForm，等待 Maker 處理。",
    "children": [],
    "relation": "data",
    "related": [
      "makerRework"
    ]
  },
  "sendBackInitiate": {
    "title": "建立新的 initiate 工作",
    "desc": "v146 menuInitiation=no 接續 initiate 工作點。",
    "children": [],
    "relation": "data",
    "related": [
      "makerRework"
    ]
  },
  "makerRework": {
    "title": "Maker 接續與重新送審",
    "desc": "Checker 退回請求結束後，等待 Maker 主動接回原交易、修正資料並再次送審。",
    "children": [],
    "relation": "data",
    "related": [
      "makerResume",
      "makerNextEntry",
      "sendBackRound"
    ]
  },
  "makerFindReturned": {
    "title": "從 My Queue 找到退回交易",
    "desc": "Maker 主動選取原交易，接續已建立的 Maker 工作。",
    "children": [],
    "relation": "data",
    "related": []
  },
  "makerResume": {
    "title": "讀取既有流程與工作畫面",
    "desc": "Resume 取得目前 Task 與 Task View，沿用既有交易及 Process Instance。",
    "children": [],
    "relation": "data",
    "related": [
      "makerRestore",
      "makerNextEntry"
    ]
  },
  "makerRestore": {
    "title": "恢復可修改的交易資料",
    "desc": "依 Task View、formKey／formData 恢復適用畫面及交易識別。",
    "children": [],
    "relation": "data",
    "related": []
  },
  "makerEditReturned": {
    "title": "Maker 修改並準備再次送審",
    "desc": "人工修正交易內容，再依畫面操作接續流程。",
    "children": [],
    "relation": "data",
    "related": []
  },
  "makerNextEntry": {
    "title": "依條件接續至交易確認",
    "desc": "再次 Next 時，依前端狀態選 Navigate 或 Initialize；符合 send_back_maker 條件的 Initialize 可接續既有流程。",
    "children": [],
    "relation": "data",
    "related": [
      "makerSummary",
      "sendBackRound"
    ]
  },
  "sendBackRound": {
    "title": "重新送審，開始新的核決輪次",
    "desc": "Maker 確認後再次執行既有 Confirm／AUTH002／Navigate；在正常需核決情境可建立新的 Queue 與 authorization Task。點擊定位原送審流程，不複製節點。",
    "children": [],
    "relation": "data",
    "related": [
      "confirm",
      "persist",
      "approveQueueInput",
      "lifecycleReview"
    ]
  }
});
