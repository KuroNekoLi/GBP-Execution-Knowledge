registerData("nodes/approve", {
  "approveCheckType": {
    "title": "辨別核決類型",
    "desc": "通過操作檢查後，BAR 判斷一般核決或業務例外核決；本圖選 BB_0001。",
    "children": [],
    "relation": "data",
    "related": [
      "approveRemaining",
      "approveOverall"
    ]
  },
  "approveQueueInput": {
    "title": "取得核決運算紀錄",
    "desc": "從 Queue 取得符合預判條件的資料列，再組成 UMS 的 Previous Approvers List；不是只取已核准者。",
    "children": [],
    "relation": "data",
    "related": [
      "matrix",
      "detailRow",
      "approveStageCalc"
    ]
  },
  "approveStageCalc": {
    "title": "判斷目前 Stage 是否滿足",
    "desc": "Matrix 定義所需人數；Queue 運算列提供計數。一般單 Level 案例比較 1 == 1，其他必要條件滿足才可得到 stageCompleted。",
    "children": [],
    "relation": "data",
    "related": [
      "matrix",
      "approveQueueInput",
      "approvePathCalc"
    ]
  },
  "approvePathCalc": {
    "title": "判斷是否仍有後續核決要求",
    "desc": "若目前 Stage 滿足，UMS 依 Matrix／Path／Stage+1 等條件尋找下一階段；若未滿足則仍需目前階段相關要求。",
    "children": [],
    "relation": "data",
    "related": [
      "approveStageCalc",
      "approveOverall"
    ]
  },
  "approveOverall": {
    "title": "判斷整體核決要求是否滿足",
    "desc": "BAR 綜合有效運算回應、Path 完成、無後續要求及相關 Parked 阻擋，產生 completed 或正常 not_completed。",
    "children": [],
    "relation": "data",
    "related": [
      "approvePathCalc",
      "approveBarResponse",
      "approveCheckResult"
    ]
  },
  "approveBarResponse": {
    "title": "回傳完成預判結果",
    "desc": "BAR REST Transformer 將整體判斷轉成 authCompleted Boolean，交給 BFF。",
    "children": [],
    "relation": "data",
    "related": [
      "approveCheckResult"
    ]
  },
  "approveExceptionAuth": {
    "title": "處理核准後的例外核決",
    "desc": "v187 exceptionRaised=yes 出口先進入 AUTH009。",
    "children": [],
    "relation": "data",
    "related": [
      "approveException",
      "approveExceptionEJ"
    ]
  },
  "approveExceptionEJ": {
    "title": "執行例外分支的交易後續",
    "desc": "AUTH009 後執行 EJ007，再抵達 BFF End。",
    "children": [],
    "relation": "data",
    "related": [
      "approveExceptionAuth",
      "approveBpmBoundary"
    ]
  },
  "approveUpdateConcept": {
    "title": "實際核決更新的責任分工",
    "desc": "AUTH008_1 與 AUTH008_2 呼叫同一個 BAR 核決 API；通過操作檢查後才更新 Queue，依後續分支決定 EJ 與 BPM 操作。",
    "children": [],
    "relation": "data",
    "related": [
      "approveBar",
      "authorizePartial",
      "approveBpmBoundary"
    ]
  },
  "approveBpmBoundary": {
    "title": "核准結果與持久化流程的關係",
    "desc": "Save 保存資料；Task Complete 才推進 Activiti User BPM。正常 v187 Approve 無明示額外 Navigate，Queue／EJ 已完成仍可能存在 Open Task。",
    "children": [],
    "relation": "data",
    "related": [
      "approveSave",
      "approveUpdateConcept",
      "lifecycleReview"
    ]
  }
});
