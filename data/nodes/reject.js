registerData("nodes/reject", {
  "rejectFetch": {
    "title": "取得原交易資料",
    "desc": "BAR 共用核決 API 先取得 EJ 及核決操作所需的交易上下文。",
    "children": [],
    "relation": "data",
    "related": []
  },
  "rejectAllowed": {
    "title": "檢查交易是否允許拒絕",
    "desc": "先執行操作允許檢核，再進入核決工作更新；正常教學情境選檢核通過。",
    "children": [],
    "relation": "data",
    "related": [
      "approveCheck"
    ]
  },
  "rejectQueueUpdate": {
    "title": "保存拒絕核決結果",
    "desc": "通過檢核後由共用 AuthorizationQueueUpdationService 執行 updateAuthQueue；成功 Reject 的明細狀態為 Rejected（2）。",
    "children": [],
    "relation": "data",
    "related": [
      "authorizeReject",
      "approveUpdateConcept",
      "reject2686"
    ]
  },
  "rejectPost": {
    "title": "依條件處理拒絕後續",
    "desc": "Stack 3 後續依核決動作、業務例外及其他條件分流。Reject 可抵達 flow_5.0，REST skipBpm 可略過引擎操作；若抵達 5.2，EJ 更新仍可進行。",
    "children": [],
    "relation": "data",
    "related": [
      "rejectSkipBpm",
      "rejectEJUpdate",
      "rejectBpmBoundary"
    ]
  },
  "rejectSkipBpm": {
    "title": "REST 配置略過 Task 相關操作",
    "desc": "REST 非空 request 路徑設定 fromRest=true，BusinessArchRestFlowSkip 可設定 skipBpm=true。若抵達相關 flow，查 Task、變數 resolver、Claim／Complete 受此配置略過。",
    "children": [],
    "relation": "data",
    "related": [
      "rejectBpmBoundary",
      "approveBpmBoundary"
    ]
  },
  "rejectEJUpdate": {
    "title": "更新拒絕後的 EJ 業務狀態",
    "desc": "若抵達 flow_5.2，UpdateTxnStatusFromAuthStackPrepare 對 Reject 準備 STATUS_VAL=3，交給 UpdateTransactionDetails。",
    "children": [],
    "relation": "data",
    "related": [
      "reject2686",
      "rejectBpmBoundary"
    ]
  },
  "rejectBpmBoundary": {
    "title": "拒絕交易不等於結束 User BPM",
    "desc": "User BPM v146 必須先完成 authorization Task，才由非 sendBack 出口走向 End；正常 v187 Reject 無明示 BPM008。Queue/EJ 的拒絕狀態不能證明引擎完成。",
    "children": [],
    "relation": "data",
    "related": [
      "rejectSkipBpm",
      "reject2686",
      "sendBackComplete",
      "approveBpmBoundary"
    ]
  },
  "reject2686": {
    "title": "Transaction 2686：拒絕後 Task 仍 Open",
    "desc": "既有 DEV 快照中，交易的核決明細已 Rejected、EJ 已拒絕，而 authorization Task 仍 Open。這是同筆交易的三類獨立證據。",
    "children": [],
    "relation": "data",
    "related": [
      "rejectBpmBoundary",
      "rejectCompare",
      "lifecycleReview"
    ]
  },
  "rejectCompare": {
    "title": "比較三種核決決定的結果",
    "desc": "三種動作均有核決更新，但 BFF 前置／後續服務與 User BPM 結果不同；各自獨立驗證 Queue、EJ、Task。",
    "children": [],
    "relation": "data",
    "related": [
      "approveBpmBoundary",
      "sendBackRound",
      "reject2686"
    ]
  }
});
