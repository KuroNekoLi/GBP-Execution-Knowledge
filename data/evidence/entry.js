registerData("evidence/entry", {
  "root": {
    "tech": "整體業務流程",
    "inp": "TXN-001（教學案例）／30,000 TWD",
    "out": "Queue 501 + Detail 701（教學案例）",
    "note": "主圖為正常 BB_0001 呼叫／執行層級；左側五個概念為定位捷徑。",
    "source": "既有 v7 P09–P14；KB26 §5、KB31 §1–3",
    "extra": "",
    "kind": "既有靜態研究"
  },
  "bff": {
    "tech": "BOA_AUTH_002",
    "inp": "Maker Confirm",
    "out": "BAR 收到建立核決工作的 REST Request",
    "note": "BFF 服務 ID → HTTP 呼叫。Confirm 上下文另列於延伸區。",
    "source": "v7 P10；KB31 §1；CodePilot GBP KB15 §23 · Maker Confirm v186",
    "extra": "",
    "kind": "既有靜態研究",
    "execution": {
      "layer": "call",
      "effects": [],
      "basis": "BFF 呼叫 BAR 的 /authorization/insertIntoAuthQueue；展開可查看 BAR 內部處理。"
    }
  },
  "rest": {
    "tech": "POST /authorization/insertIntoAuthQueue",
    "inp": "交易識別及必要上下文",
    "out": "BAR Business Process",
    "note": "已確認靜態配置分派至 process_BAR_011；完整 HTTP payload 及 Runtime Trace 未重驗。",
    "source": "KB31 §1",
    "extra": "",
    "kind": "既有靜態研究"
  },
  "process": {
    "tech": "process_BAR_011",
    "inp": "建立核決工作的 Request",
    "out": "完成 Queue Creation 服務並回傳",
    "note": "下面是 XML 主節點順序；AUTHWF2010 內部包含 UMS 查詢、分組及資料保存。",
    "source": "process_business_arch_rest.xml 273–282；KB31 §1",
    "extra": "",
    "kind": "既有靜態研究"
  },
  "fetch": {
    "tech": "FetchTransactionDetails",
    "inp": "交易識別",
    "out": "取得交易資料供 Prepare 使用",
    "note": "此處按資料用途拆解，不宣稱有兩個獨立 Java method。",
    "source": "KB31 §1–2",
    "extra": "",
    "kind": "既有靜態研究",
    "execution": {
      "layer": "bar",
      "effects": [
        "ej-read"
      ],
      "basis": "BAR 的 FetchTransactionDetails 讀取電子交易日誌，提供下一步判斷。"
    }
  },
  "identify": {
    "tech": "Transaction ID / EJ",
    "inp": "CHNL_TRANSACTION_ID = 900001（示意）",
    "out": "對應交易資料",
    "note": "",
    "source": "v7 P11；KB31 §2",
    "extra": "<table><tr><th>教學欄位</th><th>值</th></tr><tr><td>Transaction ID</td><td>900001（TXN-001）</td></tr><tr><td>SubTxn</td><td>1</td></tr></table>",
    "kind": "既有靜態研究與教學示例"
  },
  "txnData": {
    "tech": "Electronic Journal / Transaction Details",
    "inp": "",
    "out": "可供後續準備的交易條件",
    "note": "",
    "source": "KB31 §2",
    "extra": "<table><tr><th>欄位概念</th><th>教學值</th></tr><tr><td>交易碼</td><td>530210</td></tr><tr><td>金額 / 幣別</td><td>30,000 TWD</td></tr><tr><td>Maker</td><td>A（示意）</td></tr></table>",
    "kind": "既有靜態研究與教學示例"
  },
  "prepare": {
    "tech": "ExceptionInsertionRestPrepareInput",
    "inp": "交易資料 + Request／Context",
    "out": "WorkflowInsertionRqRcm",
    "note": "按資料組成拆解，非四個獨立服務或確切方法順序。",
    "source": "KB31 §2",
    "extra": "",
    "kind": "既有靜態研究",
    "execution": {
      "layer": "bar",
      "effects": [],
      "basis": "這一步位於 BAR 的 process_BAR_011 或其 AUTHWF2010 內。持久化動作標在實際保存的子步驟。"
    }
  },
  "transactionRcm": {
    "tech": "TransactionDetailRcm",
    "inp": "交易資料",
    "out": "TransactionDetailRcm",
    "note": "",
    "source": "KB31 §2",
    "extra": "",
    "kind": "既有靜態研究"
  },
  "exceptions": {
    "tech": "Exception Details",
    "inp": "",
    "out": "供 Tasklet 逐項處理的核決項目",
    "note": "",
    "source": "KB31 §2–3",
    "extra": "",
    "kind": "既有靜態研究"
  },
  "context": {
    "tech": "User / Unit / Authorizer",
    "inp": "",
    "out": "",
    "note": "",
    "source": "KB31 §2",
    "extra": "",
    "kind": "既有靜態研究"
  },
  "workflow": {
    "tech": "WorkflowInsertionRqRcm",
    "inp": "TransactionDetailRcm + Exception Details + context",
    "out": "WorkflowInsertionRqRcm",
    "note": "",
    "source": "KB31 §2",
    "extra": "<pre>{\n  transactionDetailRcm: { ... },\n  exceptionDetails: [ BB_0001, ... ],\n  context: { ... }\n}</pre><p class=\"muted\">概念結構，非實際 DTO 序列化契約。</p>",
    "kind": "既有靜態研究與教學示例"
  }
});
