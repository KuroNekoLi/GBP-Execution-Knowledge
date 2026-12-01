registerData("evidence/workflow", {
  "authwf": {
    "tech": "AUTHWF2010",
    "inp": "WorkflowInsertionRqRcm",
    "out": "Queue Creation 服務結果",
    "note": "展開 Service Binding 可沿配置追查到 Tasklet；不是多個額外 REST 呼叫。",
    "source": "service_business_arch.xml 129–137；KB26 §5、KB31 §1",
    "extra": "",
    "kind": "既有靜態研究",
    "execution": {
      "layer": "bar",
      "effects": [],
      "basis": "這一步位於 BAR 的 process_BAR_011 或其 AUTHWF2010 內。持久化動作標在實際保存的子步驟。"
    }
  },
  "binding": {
    "tech": "Service Binding",
    "inp": "AUTHWF2010",
    "out": "AuthorizationQueueCreationTasklet.insertIntoAuthQueue()",
    "note": "配置關係，非逐項獨立交易或已驗證的 runtime stack。",
    "source": "service_business_arch.xml 129–137",
    "extra": "",
    "kind": "既有靜態研究"
  },
  "creationService": {
    "tech": "AuthorizationQueueCreationService",
    "inp": "",
    "out": "",
    "note": "",
    "source": "KB26 §5；KB31 §1",
    "extra": "",
    "kind": "既有靜態研究"
  },
  "adapter": {
    "tech": "ADAPGENAPI",
    "inp": "",
    "out": "Tasklet 方法入口",
    "note": "",
    "source": "KB26 §5；KB31 §1",
    "extra": "",
    "kind": "既有靜態研究"
  },
  "tasklet": {
    "tech": "AuthorizationQueueCreationTasklet.insertIntoAuthQueue()",
    "inp": "WorkflowInsertionRqRcm",
    "out": "各核決項目的保存結果",
    "note": "清除分支只有在指定 Request 條件下才執行。",
    "source": "KB31 §1–3；bytecode offset 8–108",
    "extra": "",
    "kind": "既有靜態研究"
  },
  "cleanup": {
    "tech": "deleteDetailsFromQueue(transactionId, -100L)",
    "inp": "request.transactionDetailRcm.status",
    "out": "符合條件才呼叫清除方法",
    "note": "直接 REST Prepare 未複製 EJ status，預設 0。部署 override 未驗；不能據此認定所有舊 Queue 已刪除、已 commit 或 2144 的保留原因。",
    "source": "KB31 §1–2",
    "extra": "",
    "examples": [
      {
        "title": "舊 Queue 清除條件",
        "columns": [
          "Request RCM status",
          "結果"
        ],
        "rows": [
          [
            "0（直接 REST Prepare 預設）",
            "不觸發清除分支"
          ],
          [
            "1",
            "呼叫清除方法"
          ]
        ],
        "note": "判斷值為 Request RCM status。即使 EJ STATUS_VAL 為 1，仍以 Request RCM status 為準。"
      }
    ],
    "kind": "既有靜態研究與教學示例"
  },
  "iterate": {
    "tech": "insertIntoAuthDetails()",
    "inp": "每筆 Exception Detail",
    "out": "依類型建立核決工作",
    "note": "以下為分支圖，並非依序執行兩條路徑。",
    "source": "KB31 §3",
    "extra": "",
    "kind": "既有靜態研究"
  },
  "normal": {
    "tech": "BB_0001 · insertIntoAuthDetails()",
    "inp": "一般核決項目 BB_0001",
    "out": "本筆一般交易核決工作的資料列",
    "note": "主線：先組成初始查詢條件，取得規則，再依 Path 分組；每個回傳 Path 建立並保存 Master，再建立 Detail。",
    "source": "KB31 §3；KB26 §5",
    "extra": "",
    "kind": "既有靜態研究"
  },
  "exception": {
    "tech": "Business Exception Matrix",
    "inp": "",
    "out": "",
    "note": "非 BB_0001 的完整演算法不在本教材驗證範圍，不能當成一般 Matrix 的下一 Stage。",
    "source": "KB31 §3",
    "extra": "",
    "kind": "既有靜態研究"
  },
  "return": {
    "tech": "BOA_AUTH_002 完成",
    "inp": "",
    "out": "服務正常回傳",
    "note": "此節點摘要 Tasklet 正常返回及上層服務回傳，不代表同一方法直接送出 HTTP response 或跨系統 commit。",
    "source": "v7 P10–P14；KB31 §1",
    "extra": "",
    "kind": "既有靜態研究"
  }
});
