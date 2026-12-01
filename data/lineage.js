registerData("lineage", {
  "AUTHORIZER_LEVEL": {
    "desc": "追蹤 Matrix 的資格等級如何成為 Detail 欄位。",
    "steps": [
      [
        "matrix",
        "規則：AUTHORISATION_LEVEL（教學 2）"
      ],
      [
        "response",
        "初始核決資格回傳"
      ],
      [
        "group",
        "依 Path 整理資格"
      ],
      [
        "stageInfo",
        "取得核決階段、Level"
      ],
      [
        "detailSave",
        "組成明細"
      ],
      [
        "detailRow",
        "AUTHORIZER_LEVEL = 2（示意）"
      ]
    ]
  },
  "MATRIX_ID": {
    "desc": "從適用政策參照到 Queue Master。",
    "steps": [
      [
        "slab",
        "適用 Slab → Matrix 參照"
      ],
      [
        "matrix",
        "取得 Matrix 規則"
      ],
      [
        "response",
        "回傳 Matrix ID / Version"
      ],
      [
        "masterBuild",
        "組成 Master"
      ],
      [
        "masterSave",
        "保存 Master"
      ],
      [
        "masterRow",
        "MATRIX_ID = 1001（示意）"
      ]
    ]
  },
  "CHNL_TRANSACTION_ID": {
    "desc": "同一交易識別如何進入 Master 與 Detail。",
    "steps": [
      [
        "identify",
        "定位交易識別"
      ],
      [
        "transactionRcm",
        "整理交易資料"
      ],
      [
        "workflow",
        "組合服務輸入"
      ],
      [
        "masterBuild",
        "組成 Master"
      ],
      [
        "masterRow",
        "主紀錄交易識別"
      ],
      [
        "detailSave",
        "組成明細關聯鍵"
      ],
      [
        "detailRow",
        "明細交易識別（示意）"
      ]
    ]
  },
  "QUEUE_ID": {
    "desc": "新 Queue 識別碼的產生與 Master / Detail 關聯。",
    "steps": [
      [
        "masterSeq",
        "Sequence 產生 Queue ID"
      ],
      [
        "masterBuild",
        "組成 Master"
      ],
      [
        "masterRow",
        "保存 QUEUE_ID = 501"
      ],
      [
        "detailBuild",
        "取得 Master 關聯鍵"
      ],
      [
        "detailSave",
        "保存 Detail"
      ],
      [
        "detailRow",
        "QUEUE_ID = 501（示意）"
      ]
    ]
  },
  "ACTION_VAL": {
    "desc": "初始狀態由通用保存方法依條件決定，不是 Matrix 直接回傳。",
    "steps": [
      [
        "exceptions",
        "核決項目與相關狀態"
      ],
      [
        "context",
        "指派與相關上下文"
      ],
      [
        "detailSave",
        "保存方法判斷"
      ],
      [
        "action",
        "決定初始 Action"
      ],
      [
        "detailRow",
        "ACTION_VAL = 3（正常教學案例）"
      ]
    ]
  }
});
