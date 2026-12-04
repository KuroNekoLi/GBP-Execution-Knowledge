registerData("nodes/checker", {
  "checker": {
    "title": "Checker 接手交易",
    "desc": "Maker 已送審，Checker 接手既有工作。Queue 查找、View 檢視、Claim 認領、Authorize 核決回答四個不同問題；看見工作不等於取得工作，更不等於核決完成。",
    "children": [],
    "relation": "data",
    "related": [
      "navigate",
      "checkerClaim",
      "checkerApprove",
      "checkerQueue",
      "checkerView",
      "queueStateLifecycle",
      "fourEye"
    ]
  },
  "checkerQueue": {
    "title": "查找待核決工作",
    "desc": "My Queue 關心與自己相關或指定的工作；Pool Queue 關心可能接手的候選工作。查詢同時考慮 Queue、EJ 及登入者條件，不是只篩選 ACTION_VAL。",
    "children": [],
    "relation": "data",
    "related": [
      "matrix",
      "queueStateLifecycle",
      "checkerClaim",
      "fourEye"
    ]
  },
  "checkerView": {
    "title": "檢視核決交易",
    "desc": "開啟單筆核決詳情，檢視 EJ 交易資料、核決工作及操作旗標。檢視不是 Claim，也不是核決完成。",
    "children": [],
    "relation": "data",
    "related": [
      "checkerQueue",
      "checkerClaim"
    ]
  },
  "checkerClaim": {
    "title": "認領核決工作",
    "desc": "Claim 認領業務 Queue；Unclaim 釋放工作。正常情境更新 ACTION_VAL／AUTHORIZER_ID，但不必同步改變 Activiti ASSIGNEE_。",
    "children": [],
    "relation": "data",
    "related": [
      "queueStateLifecycle",
      "claimBoundary",
      "sendBackComplete"
    ]
  },
  "checkerApprove": {
    "title": "提交核決決定",
    "desc": "Checker 提交核決決定。先選擇 BFF URI 6039 或 6097（互斥入口），再依各自 OP2 Mapping 進入不同 Service BPM。",
    "children": [],
    "relation": "data",
    "related": [
      "approveDecide",
      "approveCheck",
      "approveFinal",
      "approvePartial",
      "sendBackRoute",
      "rejectRoute",
      "v2EntryAtlas",
      "authBpm6039",
      "authBpm6097"
    ]
  },
  "approvePrepare": {
    "title": "準備交易模型",
    "desc": "共用編排準備交易資料模型。",
    "children": [],
    "relation": "data",
    "related": []
  },
  "approveFetch": {
    "title": "讀取既有 EJ",
    "desc": "讀取單筆既有 EJ 交易詳情。",
    "children": [],
    "relation": "data",
    "related": []
  },
  "approveRekey": {
    "title": "檢查覆核資料",
    "desc": "依配置驗證需重新輸入的欄位。驗證通過才繼續處理動作。",
    "children": [],
    "relation": "data",
    "related": []
  },
  "approveDecide": {
    "title": "識別核決動作",
    "desc": "解析核決動作：1 → approve、2 → reject、6 → sendBack。三者為互斥情境，不依序執行。",
    "children": [],
    "relation": "data",
    "related": [
      "queueStateLifecycle",
      "rejectCompare"
    ]
  },
  "approveCheck": {
    "title": "預判核決要求是否滿足",
    "desc": "AUTH010 先預判本次 Approve 後是否滿足核決要求，再由 BFF 選擇實際業務處理。預判不是寫入 Approved，也不是完成 User BPM。",
    "children": [],
    "relation": "data",
    "related": [
      "approveRemaining",
      "approveCheckResult",
      "approveQueueInput",
      "approveStageCalc",
      "approvePathCalc",
      "approveOverall",
      "approveBarResponse",
      "v2Engine"
    ]
  },
  "approveCheckFetch": {
    "title": "取得交易與核決上下文",
    "desc": "讀取交易與目前核決上下文，供狀態與規則判斷。",
    "children": [],
    "relation": "data",
    "related": []
  },
  "approveCheckAllowed": {
    "title": "檢查是否允許核決",
    "desc": "依交易狀態檢查本次核決操作是否允許。",
    "children": [],
    "relation": "data",
    "related": []
  },
  "approveRemaining": {
    "title": "計算目前及後續核決要求",
    "desc": "BAR 從 Queue 取得運算紀錄，組成 Previous Approvers List；UMS 使用 Matrix 判斷 Stage 是否滿足、Path 是否仍需後續要求。",
    "children": [],
    "relation": "data",
    "related": [
      "approveQueueInput",
      "approveStageCalc",
      "approvePathCalc"
    ]
  },
  "approveCheckResult": {
    "title": "轉換完成預判並選擇後續路徑",
    "desc": "BFF 接收 BAR authCompleted，轉為 approvalCompleted=yes/no；不重算 Matrix。選擇 yes、no 或待查，觀察下游編排。",
    "children": [],
    "relation": "data",
    "related": []
  },
  "approveFinal": {
    "title": "執行最終核准後續",
    "desc": "整體完成預判 yes 後，v187 安排交易專屬業務、提取結果、Save、實際核決更新，再依 exceptionRaised 選擇後續。",
    "children": [],
    "relation": "data",
    "related": [
      "approveOp3",
      "approveOp10",
      "approveSave",
      "approveBar",
      "approveException",
      "approveNotify",
      "approveExceptionAuth",
      "approveExceptionEJ",
      "approveBpmBoundary"
    ]
  },
  "approveOp3": {
    "title": "執行核准業務",
    "desc": "BFF 透過交易執行委派選擇核准業務服務。",
    "children": [],
    "relation": "data",
    "related": [
      "authOpDispatch"
    ]
  },
  "approveOp10": {
    "title": "取出核准服務結果",
    "desc": "v187 編排在 OP3 之後安排 OP10，提取核准服務結果。",
    "children": [],
    "relation": "data",
    "related": [
      "authOpDispatch"
    ]
  },
  "approveSave": {
    "title": "保存流程業務屬性",
    "desc": "v187 在核准結果處理之後呼叫 Save 保存業務屬性。",
    "children": [],
    "relation": "data",
    "related": [
      "navigate",
      "approveBpmBoundary"
    ]
  },
  "approveBar": {
    "title": "更新核決結果",
    "desc": "v187 該節點呼叫 BAR BOA_AUTH_008，進行核決及取得下一批核決人相關處理。",
    "children": [],
    "relation": "data",
    "related": [
      "approveUpdateConcept",
      "approveBpmBoundary",
      "authorizePartial"
    ]
  },
  "approveException": {
    "title": "檢查核准業務例外",
    "desc": "AUTH003 檢查核准業務例外，v187 的 exceptionRaised=no 接通知；yes 接 AUTH009、EJ007。",
    "children": [],
    "relation": "data",
    "related": [
      "approveExceptionAuth",
      "approveExceptionEJ",
      "approveNotify"
    ]
  },
  "approveNotify": {
    "title": "送出通知（無例外）",
    "desc": "本圖選取 exceptionRaised=no，保存的 v187 流程接續通知服務。",
    "children": [],
    "relation": "data",
    "related": [
      "approveBpmBoundary",
      "lifecycleReview"
    ]
  },
  "queueStateLifecycle": {
    "title": "ACTION_VAL：核決明細的工作狀態",
    "desc": "ACTION_VAL 屬於 Authorizer Detail，記錄核決工作進度；與 EJ STATUS_VAL、Request action、Activiti Task 欄位是不同語境。",
    "children": [],
    "relation": "data",
    "related": [
      "action",
      "detailRow",
      "checkerQueue",
      "checkerClaim",
      "approveDecide"
    ]
  },
  "claimBoundary": {
    "title": "Queue Claim／Unclaim 與 Activiti Claim",
    "desc": "業務工作歸屬與引擎任務歸屬獨立。Queue 認領不等於 Activiti Claim；引擎 Claim 也不等於 Complete。",
    "children": [],
    "relation": "data",
    "related": [
      "checkerClaim",
      "queueStateLifecycle",
      "sendBackComplete",
      "approveBpmBoundary"
    ]
  }
});
