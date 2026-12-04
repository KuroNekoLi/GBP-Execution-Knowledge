registerData("nodes/authorize-api", {
  "authApi6039": {
    "title": "POST /transaction/authorize",
    "desc": "Checker 呼叫所選 API；BOA_URIS 提供 URI_ID=6039 及入口 OPERATION_ID=2。",
    "children": [],
    "relation": "data",
    "related": [
      "v2BffRouting",
      "v2EntryAtlas"
    ]
  },
  "authMapping6039": {
    "title": "6039 / OP2 · 查找 URI Mapping",
    "desc": "依 Channel / Entity / URI_ID / TXN_CODE / Operation 查找配置，預設 TXN_CODE=-1、OP2 對應 BOA_UTLC_SRVC_PRCSS_003。",
    "children": [],
    "relation": "data",
    "related": [
      "v2BffRouting",
      "v2Dispatch"
    ]
  },
  "authBpm6039": {
    "title": "載入 Authorize V1",
    "desc": "BOA_UTLC_SRVC_PRCSS_003 v187：展開以實際服務節點與條件呈現選定路徑。",
    "children": [],
    "relation": "data",
    "related": [
      "checkerApprove",
      "v2Authorize",
      "v2Dispatch"
    ]
  },
  "authApi6097": {
    "title": "POST /transaction/v2/authorize",
    "desc": "Checker 呼叫所選 API；BOA_URIS 提供 URI_ID=6097 及入口 OPERATION_ID=2。",
    "children": [],
    "relation": "data",
    "related": [
      "v2BffRouting",
      "v2EntryAtlas"
    ]
  },
  "authMapping6097": {
    "title": "6097 / OP2 · 查找 URI Mapping",
    "desc": "依 Channel / Entity / URI_ID / TXN_CODE / Operation 查找配置，預設 TXN_CODE=-1、OP2 對應 BOA_UTLC_SRVC_PRCSS_003_v2。",
    "children": [],
    "relation": "data",
    "related": [
      "v2BffRouting",
      "v2Dispatch"
    ]
  },
  "authBpm6097": {
    "title": "載入 Authorize V2",
    "desc": "BOA_UTLC_SRVC_PRCSS_003_v2 v2：展開以實際服務節點與條件呈現選定路徑。",
    "children": [],
    "relation": "data",
    "related": [
      "checkerApprove",
      "v2Authorize",
      "v2Dispatch"
    ]
  },
  "authRekeyGate": {
    "title": "Rekey 驗證結果",
    "desc": "BOA_REKEY_002 之後的 exclusiveGateway；yes 進 BOA_EJ_019，no 直接到另一 BFF End。",
    "children": [],
    "relation": "data",
    "related": [
      "v2Authorize",
      "v2Activiti"
    ]
  },
  "authActionGate": {
    "title": "選擇核決動作",
    "desc": "BOA_EJ_019 之後的 exclusiveGateway；approve → AUTH010、reject → OP4、sendBack → OP5。",
    "children": [],
    "relation": "data",
    "related": [
      "v2Authorize",
      "v2Activiti"
    ]
  },
  "authCompletionGate": {
    "title": "是否已滿足核決要求",
    "desc": "AUTH010 回傳後，BFF Gateway 依 yes/no 分流。unknown 僅為教學停止位置。",
    "children": [],
    "relation": "data",
    "related": [
      "v2Authorize",
      "v2Activiti"
    ]
  },
  "authExceptionGate": {
    "title": "是否有業務例外",
    "desc": "BOA_AUTH_003 之後的 exclusiveGateway；yes → AUTH009 → EJ007，no → BOA_USR_020。",
    "children": [],
    "relation": "data",
    "related": [
      "v2Authorize",
      "v2Activiti"
    ]
  },
  "authSendBackGate": {
    "title": "是否為退回操作",
    "desc": "AUTH008_1 之後的 Gateway；sendBack 進入 Navigate；其他進 BAR_USR_017。",
    "children": [],
    "relation": "data",
    "related": [
      "v2Authorize",
      "v2Activiti"
    ]
  },
  "authAfterNavigateGate": {
    "title": "導航後核決動作判斷",
    "desc": "Navigate 後的 Gateway；非 approve → BOA_USR_019，approve → BAR_USR_017。",
    "children": [],
    "relation": "data",
    "related": [
      "v2Authorize",
      "v2Activiti"
    ]
  },
  "authEnd": {
    "title": "BFF Service BPM End",
    "desc": "所選 BPMN 成功主線抵達 BFF End，不能推論 User BPM 已結束。",
    "children": [],
    "relation": "data",
    "related": [
      "v2Authorize",
      "v2Activiti"
    ]
  },
  "authRekeyEnd": {
    "title": "BFF End · Rekey 未通過",
    "desc": "Rekey 未通過直接結束本次 BFF Service BPM，沒有進入後續核決分支。",
    "children": [],
    "relation": "data",
    "related": [
      "v2Authorize",
      "v2Activiti"
    ]
  },
  "authOpDispatch": {
    "title": "交易專屬 OP 分派（Authorize）",
    "desc": "TransactionExecutionDelegate 依當前 URI_ID、TXN_CODE 與 OP 查找 Mapping，BusinessProcessor 優先 BIZ_SERVICE_ID，否則 BPM_PROCESS_ID。",
    "children": [],
    "relation": "data",
    "related": [
      "v2Dispatch",
      "v2BffRouting",
      "v2TradeCase"
    ]
  },
  "authNavigateV2": {
    "title": "V2 退回導航",
    "desc": "6097 的 Send Back 使用 BOA_BPM_008_v2，與 6039 的 BOA_BPM_008 不同。",
    "children": [],
    "relation": "data",
    "related": [
      "v2Authorize",
      "v2Activiti"
    ]
  },
  "authV2Prepare": {
    "title": "V2 準備交易模型",
    "desc": "從輸入準備交易明細模型。",
    "children": [],
    "relation": "data",
    "related": [
      "approvePrepare",
      "v2Authorize"
    ]
  },
  "authV2Fetch": {
    "title": "V2 取得 EJ 交易資料",
    "desc": "從 EJ 取得交易資料；共用服務 ID。",
    "children": [],
    "relation": "data",
    "related": [
      "approveFetch",
      "v2Authorize"
    ]
  },
  "authV2Rekey": {
    "title": "V2 驗證覆核資料",
    "desc": "驗證 Rekey 後交給 rekeyValidated Gateway。",
    "children": [],
    "relation": "data",
    "related": [
      "approveRekey",
      "v2Authorize"
    ]
  },
  "authV2Resolver": {
    "title": "V2 解析核決動作",
    "desc": "解析 authorizerAction，後續由 Gateway 分流。",
    "children": [],
    "relation": "data",
    "related": [
      "approveDecide",
      "v2Authorize"
    ]
  },
  "authV2Check": {
    "title": "V2 判斷核決完成需求",
    "desc": "呼叫核決預判服務，再依 approvalCompleted 分流。",
    "children": [],
    "relation": "data",
    "related": [
      "approveCheck",
      "v2Authorize"
    ]
  },
  "authV2Op3": {
    "title": "V2 執行交易核准操作",
    "desc": "依 6097 / TXN_CODE / OP3 Mapping 動態分派。",
    "children": [],
    "relation": "data",
    "related": [
      "authOpDispatch",
      "v2Authorize"
    ]
  },
  "authV2Op4": {
    "title": "V2 執行交易拒絕操作",
    "desc": "依 6097 / TXN_CODE / OP4 Mapping 動態分派。",
    "children": [],
    "relation": "data",
    "related": [
      "authOpDispatch",
      "v2Authorize"
    ]
  },
  "authV2Op5": {
    "title": "V2 執行交易退回操作",
    "desc": "依 6097 / TXN_CODE / OP5 Mapping 動態分派。",
    "children": [],
    "relation": "data",
    "related": [
      "authOpDispatch",
      "v2Authorize"
    ]
  },
  "authV2Auth1": {
    "title": "V2 保存本次核決結果",
    "desc": "執行共用 AUTH008；節點 _1 與 _2 呼叫同一 Service ID。",
    "children": [],
    "relation": "data",
    "related": [
      "authorizePartial",
      "v2Authorize"
    ]
  },
  "authV2Auth2": {
    "title": "V2 最終核准核決服務",
    "desc": "OP3 直接接 AUTH008_2；無 OP10、無 BPM009。",
    "children": [],
    "relation": "data",
    "related": [
      "approveBar",
      "v2Authorize"
    ]
  },
  "authV2Exception": {
    "title": "V2 檢查業務例外",
    "desc": "取得核准交易的業務例外結果。",
    "children": [],
    "relation": "data",
    "related": [
      "approveException",
      "v2Authorize"
    ]
  },
  "authV2ExceptionAuth": {
    "title": "V2 建立例外核決工作",
    "desc": "exceptionRaised=yes 分支。",
    "children": [],
    "relation": "data",
    "related": [
      "approveExceptionAuth",
      "v2Authorize"
    ]
  },
  "authV2ExceptionEJ": {
    "title": "V2 更新例外交易狀態",
    "desc": "AUTH009 之後更新 EJ 的 BPMN 位置。",
    "children": [],
    "relation": "data",
    "related": [
      "approveExceptionEJ",
      "v2Authorize"
    ]
  },
  "authV2NotifyApprovers": {
    "title": "V2 取得待通知核決人",
    "desc": "非 Send Back 或導航後 approve 分支的通知清單。",
    "children": [],
    "relation": "data",
    "related": [
      "notifyNonSendBack",
      "v2Authorize"
    ]
  },
  "authV2NotifyCommon": {
    "title": "V2 通知核決人與 Maker",
    "desc": "正常通知出口；存在 error boundary 直接到 BFF End。",
    "children": [],
    "relation": "data",
    "related": [
      "notifyCommon",
      "v2Authorize"
    ]
  },
  "authV2NotifyMaker": {
    "title": "V2 通知 Maker 核准",
    "desc": "exceptionRaised=no 正常通知出口；存在 error boundary 直接到 BFF End。",
    "children": [],
    "relation": "data",
    "related": [
      "approveNotify",
      "v2Authorize"
    ]
  }
});
