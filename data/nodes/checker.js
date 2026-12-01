registerData("nodes/checker", {
  "checker": {
    "title": "Checker 接手交易",
    "desc": "Maker 成功送審後，Checker 查找待核決工作、檢視交易，依情境認領。核決提交是下一個母流程步驟。",
    "children": [],
    "relation": "data",
    "related": [
      "navigate",
      "checkerClaim",
      "checkerApprove"
    ]
  },
  "checkerQueue": {
    "title": "查找待核決工作",
    "desc": "由個人或待認領清單找到符合查詢條件的工作。",
    "children": [],
    "relation": "data",
    "related": []
  },
  "checkerView": {
    "title": "檢視核決交易",
    "desc": "開啟單筆核決詳情，檢視交易內容、核決工作及操作狀態。",
    "children": [],
    "relation": "data",
    "related": []
  },
  "checkerClaim": {
    "title": "認領核決工作",
    "desc": "本圖選取需要認領的情境。Claim 更新 Authorization Queue 的工作分派。",
    "children": [],
    "relation": "data",
    "related": []
  },
  "checkerApprove": {
    "title": "提交核決決定",
    "desc": "共用 v187 BFF 核決編排：識別 Approve、Send Back、Reject，再依相應條件安排服務。本圖呈現選定情境，不是即時執行。",
    "children": [],
    "relation": "data",
    "related": [
      "approveDecide",
      "approveCheck",
      "approveFinal",
      "approvePartial",
      "sendBackRoute",
      "rejectRoute"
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
    "related": []
  },
  "approveCheck": {
    "title": "判斷是否為最終核准",
    "desc": "BAR 計算套用本次核決後是否滿足核決要求，BFF 再把結果轉為 approvalCompleted。",
    "children": [],
    "relation": "data",
    "related": [
      "approveRemaining",
      "approveCheckResult"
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
    "title": "計算剩餘核決要求",
    "desc": "針對一般交易核決，依 Matrix、目前核決紀錄及相關條件判斷是否仍需要後續核決。",
    "children": [],
    "relation": "data",
    "related": []
  },
  "approveCheckResult": {
    "title": "回傳核決完成判斷",
    "desc": "BAR 回傳 authCompleted，由 BFF 轉成 approvalCompleted 供編排選擇路徑。",
    "children": [],
    "relation": "data",
    "related": []
  },
  "approveFinal": {
    "title": "執行最終核准後續",
    "desc": "在 v187，最終核准路徑接續 OP3、OP10、保存 BPM 業務屬性、呼叫 BAR Authorize，再檢查業務例外。",
    "children": [],
    "relation": "data",
    "related": [
      "approveOp3",
      "approveOp10",
      "approveSave",
      "approveBar",
      "approveException",
      "approveNotify"
    ]
  },
  "approveOp3": {
    "title": "執行核准業務",
    "desc": "BFF 透過交易執行委派選擇核准業務服務。",
    "children": [],
    "relation": "data",
    "related": []
  },
  "approveOp10": {
    "title": "取出核准服務結果",
    "desc": "v187 編排在 OP3 之後安排 OP10，提取核准服務結果。",
    "children": [],
    "relation": "data",
    "related": []
  },
  "approveSave": {
    "title": "保存流程業務屬性",
    "desc": "v187 在核准結果處理之後呼叫 Save 保存業務屬性。",
    "children": [],
    "relation": "data",
    "related": [
      "navigate"
    ]
  },
  "approveBar": {
    "title": "更新核決結果",
    "desc": "v187 該節點呼叫 BAR BOA_AUTH_008，進行核決及取得下一批核決人相關處理。",
    "children": [],
    "relation": "data",
    "related": []
  },
  "approveException": {
    "title": "檢查核准業務例外",
    "desc": "檢查核准服務是否有要回傳的業務例外。",
    "children": [],
    "relation": "data",
    "related": []
  },
  "approveNotify": {
    "title": "送出通知（無例外）",
    "desc": "本圖選取 exceptionRaised=no，保存的 v187 流程接續通知服務。",
    "children": [],
    "relation": "data",
    "related": []
  }
});
