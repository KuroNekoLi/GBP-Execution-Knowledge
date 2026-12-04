registerData("evidence/persistence", {
  "convert": {
    "tech": "AuthorizationQueueCreationTasklet",
    "inp": "UMS 回傳的初始核決要求",
    "out": "Master 與 Detail 資料物件",
    "note": "概念摘要，不是額外 Tasklet 呼叫。實際建立／保存位於主圖 BB_0001 分支的 Path 迴圈。",
    "source": "KB31 §3；offset 254 / 331 / 357；v12 P08–10",
    "extra": "<div class=\"policy-diagram\" role=\"img\" aria-label=\"教學資料映射；Master／Detail 並非 Activiti Task，保存呼叫不代表獨立 commit。\"><div class=\"policy-stage\"><strong>初始核決要求</strong><span>Matrix 1001 · Path 1 · Stage 1 · Level 2 · 1 人</span></div><span class=\"policy-arrow\" aria-hidden=\"true\">↓</span><div class=\"policy-stage\"><strong>Queue Master 501</strong><span>TXN-001 · Matrix 1001 · Path 1</span></div><span class=\"policy-arrow\" aria-hidden=\"true\">↓</span><div class=\"policy-stage\"><strong>Authorizer Detail 701</strong><span>Queue 501 · Stage 1 · Level 2 · 1 人 · Pending (3)</span></div></div><p class=\"muted\">教學資料映射；Master／Detail 並非 Activiti Task，保存呼叫不代表獨立 commit。</p>",
    "kind": "既有靜態研究"
  },
  "group": {
    "tech": "groupApproversByMatrixPathId()",
    "inp": "Approver List",
    "out": "按 Path ID 分組",
    "note": "",
    "source": "KB31 §3；offset 254",
    "extra": "",
    "examples": [
      {
        "title": "依 Path 分組的教學資料",
        "columns": [
          "Path",
          "Queue",
          "初始資格"
        ],
        "rows": [
          [
            "1",
            "501",
            "Stage 1／Level 2／1 人"
          ],
          [
            "2（雙 Path 範例）",
            "502",
            "Stage 1／Level 3／1 人"
          ]
        ],
        "note": "Path 1 為 TXN-001 的單 Path 主例；Path 2 僅延伸示意，不能推論兩條 Path 都必須核准。"
      }
    ],
    "kind": "既有靜態研究與教學示例",
    "execution": {
      "layer": "bar",
      "effects": [],
      "basis": "這一步位於 BAR 的 process_BAR_011 或其 AUTHWF2010 內。持久化動作標在實際保存的子步驟。"
    }
  },
  "pathLoop": {
    "tech": "Per Path · 迴圈",
    "inp": "按 Path 分組的 Approver List",
    "out": "各 Path 的 Master 與 Authorizer Detail",
    "note": "正常 BB_0001 路徑的執行摘要，不等同多 Path 全部必須核准。",
    "source": "KB31 §3；offset 254 / 331 / 357",
    "extra": "",
    "kind": "既有靜態研究",
    "execution": {
      "layer": "bar",
      "effects": [],
      "basis": "這一步位於 BAR 的 process_BAR_011 或其 AUTHWF2010 內。持久化動作標在實際保存的子步驟。"
    }
  },
  "masterBuild": {
    "tech": "buildHbcTxnAuthQueueDtl()",
    "inp": "交易條件 + Matrix / Path",
    "out": "待保存的 Queue Master 資料物件（教學 501）",
    "note": "組成資料物件，與實際保存節點分開。版本參照不等於完整歷史政策快照。",
    "source": "KB26 §5；KB31 §3；v12 P09",
    "extra": "",
    "kind": "既有靜態研究",
    "execution": {
      "layer": "bar",
      "effects": [],
      "basis": "這一步位於 BAR 的 process_BAR_011 或其 AUTHWF2010 內。持久化動作標在實際保存的子步驟。"
    }
  },
  "masterSeq": {
    "tech": "HBC_TXN_AUTH_QUEUE_DTL_SEQ",
    "inp": "",
    "out": "QUEUE_ID = 501（示意）",
    "note": "",
    "source": "KB26 §5；KB31 §3",
    "extra": "",
    "kind": "既有靜態研究",
    "system": "oracle"
  },
  "masterSave": {
    "tech": "Queue Master persistence · offset 331",
    "inp": "HbcTxnAuthQueueDtl 資料物件",
    "out": "HBC_TXN_AUTH_QUEUE_DTL 主紀錄（成功路徑）",
    "note": "offset 為 bytecode 位置；未假設獨立 commit。",
    "source": "KB31 §3；offset 331",
    "extra": "",
    "kind": "既有靜態研究",
    "execution": {
      "layer": "bar",
      "effects": [
        "queue-write"
      ],
      "basis": "AUTHWF2010 逐 Path 保存 Queue Master，對應 HBC_TXN_AUTH_QUEUE_DTL。此位置能確認保存呼叫，交易提交另需證據。"
    }
  },
  "masterRow": {
    "tech": "HBC_TXN_AUTH_QUEUE_DTL",
    "inp": "",
    "out": "",
    "note": "",
    "source": "KB26 §5；KB31 §3",
    "extra": "",
    "examples": [
      {
        "title": "Master 教學欄位",
        "columns": [
          "欄位",
          "值",
          "說明"
        ],
        "rows": [
          [
            "CHNL_TRANSACTION_ID",
            "900001",
            "TXN-001"
          ],
          [
            "CHNL_SUB_TXN_ID",
            "1",
            "子交易"
          ],
          [
            "QUEUE_ID",
            "501",
            "工作識別"
          ],
          [
            "EXCEPTION_ID",
            "BB_0001",
            "一般授權"
          ],
          [
            "MATRIX_ID",
            "1001",
            "政策參照"
          ],
          [
            "MATRIX_VERSION_NO",
            "0",
            "當次版本"
          ],
          [
            "MATRIX_PATH_ID",
            "1",
            "核決路徑"
          ]
        ],
        "note": "TXN-001（900001）教學資料，非 DEV 實際查詢結果。"
      }
    ],
    "kind": "既有靜態研究與教學示例",
    "system": "oracle"
  },
  "detailBuild": {
    "tech": "insertAuthorizersFromTransactionAuthMatrix()",
    "inp": "Queue ID + Approver / Stage 資訊",
    "out": "Authorizer Detail（教學 701）",
    "note": "一筆 Detail 不必然等於一位候選或已核准的人。",
    "source": "KB31 §3；offset 357；v12 P09",
    "extra": "",
    "kind": "既有靜態研究",
    "execution": {
      "layer": "bar",
      "effects": [],
      "basis": "這一步位於 BAR 的 process_BAR_011 或其 AUTHWF2010 內。持久化動作標在實際保存的子步驟。"
    }
  },
  "stageInfo": {
    "tech": "Approver / stageInfoMap",
    "inp": "",
    "out": "Stage 1 / Level 2 / 要求 1 人（示意）",
    "note": "",
    "source": "KB26 §5；KB31 §3",
    "extra": "",
    "kind": "既有靜態研究",
    "execution": {
      "layer": "bar",
      "effects": [],
      "basis": "這一步位於 BAR 的 process_BAR_011 或其 AUTHWF2010 內。持久化動作標在實際保存的子步驟。"
    }
  },
  "detailSave": {
    "tech": "saveHbcTxnAuthQueueAuthrzDtl()",
    "inp": "Master 關聯鍵 + Approver / Stage 資訊",
    "out": "Authorizer Detail",
    "note": "",
    "source": "KB26 §5；KB31 §3",
    "extra": "",
    "kind": "既有靜態研究",
    "execution": {
      "layer": "bar",
      "effects": [
        "queue-write"
      ],
      "basis": "AUTHWF2010 保存 Authorizer Detail，對應 HBC_TXN_AUTH_QUEUE_AUTHRZ_DTL。"
    }
  },
  "detailSeq": {
    "tech": "HBC_AUTH_QUEUE_AUTHRZ_DTL_SEQ",
    "inp": "",
    "out": "AUTHRZ_QUEUE_ID = 701（示意）",
    "note": "",
    "source": "KB26 §5；KB31 §3",
    "extra": "",
    "kind": "既有靜態研究",
    "system": "oracle"
  },
  "action": {
    "tech": "ACTION_VAL",
    "inp": "",
    "out": "",
    "note": "通用方法分支摘要，實際可達條件須依完整 Request / 配置確認；已查直接 REST Prepare 未設定 actionPerformed，預設 0。",
    "source": "KB26 §5；KB31 §2–3",
    "extra": "",
    "examples": [
      {
        "title": "通用方法初始狀態（依判斷優先順序）",
        "columns": [
          "條件",
          "ACTION_VAL"
        ],
        "rows": [
          [
            "actionPerformed = 1",
            "1 · Approved"
          ],
          [
            "Exception 為 Parked",
            "9 · Parked"
          ],
          [
            "已指定 Authorizer ID 且符合 Claim 條件",
            "7 · Claimed"
          ],
          [
            "其他（一般未核准、未認領）",
            "3 · Pending"
          ]
        ],
        "note": "通用方法分支。正式請求能觸發的條件需依部署設定確認。"
      }
    ],
    "kind": "既有靜態研究與教學示例"
  },
  "detailRow": {
    "tech": "HBC_TXN_AUTH_QUEUE_AUTHRZ_DTL",
    "inp": "",
    "out": "",
    "note": "",
    "source": "KB26 §5；KB31 §3",
    "extra": "",
    "examples": [
      {
        "title": "Detail 教學欄位",
        "columns": [
          "欄位",
          "值",
          "說明"
        ],
        "rows": [
          [
            "CHNL_TRANSACTION_ID",
            "900001",
            "對應 Master"
          ],
          [
            "CHNL_SUB_TXN_ID",
            "1",
            "對應 Master"
          ],
          [
            "QUEUE_ID",
            "501",
            "對應 Master"
          ],
          [
            "AUTHRZ_QUEUE_ID",
            "701",
            "明細識別"
          ],
          [
            "MATRIX_STAGE_ID",
            "1",
            "階段"
          ],
          [
            "AUTHORIZER_LEVEL",
            "2",
            "資格"
          ],
          [
            "NO_OF_APPROVALS",
            "1",
            "所需核決人數"
          ],
          [
            "AUTHORIZER_ID",
            "依指派模式",
            "指定／處理人員"
          ],
          [
            "AUTHORIZING_PARTY_ID",
            "依配置",
            "組織"
          ],
          [
            "ACTION_VAL",
            "3",
            "Pending"
          ]
        ],
        "note": "TXN-001（900001）教學資料，非 DEV 實際查詢結果。"
      }
    ],
    "kind": "既有靜態研究與教學示例",
    "system": "oracle"
  }
});
