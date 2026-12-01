registerData("evidence/reject", {
  "rejectFetch": {
    "tech": "Stack 3 · FetchTransactionDetails",
    "source": "KB19 §§2、4、7；KB15 §11.5；KB13 §9；v12 P26–28",
    "kind": "既有靜態研究與教學概念",
    "note": "歷史 2026-11-26 DEV mapping 為 6136 /authorization/authorize → Stack 3；不把歷史 6070 或當時 mapping 當現行部署。",
    "inp": "原交易識別與核決請求",
    "out": "交易狀態及上下文",
    "extra": "",
    "execution": {
      "layer": "bar",
      "effects": [
        "ej-read"
      ],
      "basis": "依已查 Stack 3 靜態配置；所選正常成功路徑，不代表每筆交易或獨立 commit。"
    }
  },
  "rejectAllowed": {
    "tech": "Stack 3 · authorization operation gate",
    "source": "KB19 §§2、4、7；KB15 §11.5；KB13 §9；v12 P26–28；GBP_P23_P25_Authorize_Common_Stack_3_Interactive.html §狀態檢核",
    "kind": "既有靜態研究與教學概念",
    "note": "不允許的狀態可導致 BCF0157；本圖不呈現錯誤後續。BFF OP4 先於此 gate，不能保證跨服務防重或無 Host 副作用。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bar",
      "effects": [],
      "basis": "依已查 Stack 3 靜態配置；所選正常成功路徑，不代表每筆交易或獨立 commit。"
    }
  },
  "rejectQueueUpdate": {
    "tech": "AuthorizationQueueUpdationService · updateAuthQueue",
    "source": "KB19 §§2、4、7；KB15 §11.5；KB13 §9；v12 P26–28",
    "kind": "既有靜態研究與教學概念",
    "note": "同一共用 API 也處理 Approve／Send Back；其他 Queue 行、輪次、例外及 commit 依條件，不宣稱全部工作固定更新。",
    "inp": "核決明細及拒絕動作",
    "out": "本次成功拒絕明細 ACTION_VAL=2",
    "extra": "",
    "examples": [
      {
        "title": "TXN-001 教學假設",
        "columns": [
          "欄位",
          "更新前",
          "成功拒絕後"
        ],
        "rows": [
          [
            "Queue / Detail",
            "501 / 701",
            "501 / 701"
          ],
          [
            "ACTION_VAL",
            "7 · Claimed",
            "2 · Rejected"
          ]
        ],
        "note": "同一單 Checker 教學例；不是 2686 的實際 Queue ID 或完整 Audit Trace。"
      }
    ],
    "execution": {
      "layer": "bar",
      "effects": [
        "queue-write"
      ],
      "basis": "依已查 Stack 3 靜態配置；所選正常成功路徑，不代表每筆交易或獨立 commit。",
      "conditional": [
        "queue-write"
      ]
    }
  },
  "rejectPost": {
    "tech": "Common Stack 3 · flow_5.0–5.2",
    "source": "KB19 §§2、4、7；KB15 §11.5；KB13 §9；v12 P26–28",
    "kind": "既有靜態研究與教學概念",
    "note": "以下展開為 REST skipBpm=true 且抵達 EJ 更新的選定靜態路徑。不能推定所有 Reject 均走相同分支或實際已提交。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bar",
      "effects": [],
      "basis": "依已查 Stack 3 靜態配置；所選正常成功路徑，不代表每筆交易或獨立 commit。"
    }
  },
  "rejectSkipBpm": {
    "tech": "BusinessArchRestFlowSkip · isFromRest · skipBpm",
    "source": "KB19 §§2、4、7；KB15 §11.5；KB13 §9；v12 P26–28",
    "kind": "既有靜態研究與教學概念",
    "note": "本格說明略過效果，不是執行 WFMSRV0023、BA_BPM_004 或 WFMSRV0022。flag 在 REST 入口設定，不是 Queue 更新後才設定；未取得 2686 的有效 flag trace。",
    "inp": "",
    "out": "",
    "extra": "",
    "examples": [
      {
        "title": "REST skipBpm=true 且抵達時",
        "columns": [
          "Flow",
          "服務",
          "效果"
        ],
        "rows": [
          [
            "5.0",
            "WFMSRV0023",
            "略過查 Task"
          ],
          [
            "5.0.1",
            "BA_BPM_004",
            "略過 BPM 變數 resolver"
          ],
          [
            "5.1",
            "WFMSRV0022",
            "略過 Claim / Complete"
          ],
          [
            "5.2",
            "UpdateTransactionDetails",
            "無此 skip，仍可更新 EJ"
          ]
        ],
        "note": "配置順序不等於實際逐筆 Trace；非 REST、其他分支另核。"
      }
    ],
    "execution": {
      "layer": "bar",
      "effects": [],
      "basis": "依已查 Stack 3 靜態配置；所選正常成功路徑，不代表每筆交易或獨立 commit。"
    }
  },
  "rejectEJUpdate": {
    "tech": "flow_5.2 · UpdateTxnStatusFromAuthStackPrepare · UpdateTransactionDetails",
    "source": "KB19 §§2、4、7；KB15 §11.5；KB13 §9；v12 P26–28",
    "kind": "既有靜態研究與教學概念",
    "note": "5.2 不帶 skipBpm；準備狀態與實際更新仍須符合執行條件，不證明 commit、Host 結果或 User BPM End。",
    "inp": "拒絕操作與交易上下文",
    "out": "Reject → STATUS_VAL=3（若成功更新）",
    "extra": "",
    "execution": {
      "layer": "bar",
      "effects": [
        "ej-write"
      ],
      "basis": "依已查 Stack 3 靜態配置；所選正常成功路徑，不代表每筆交易或獨立 commit。",
      "conditional": [
        "ej-write"
      ]
    }
  },
  "rejectBpmBoundary": {
    "tech": "User BPM v146 · Task Complete · Stack 3 skipBpm",
    "source": "KB19 §§2、4、7；KB15 §11.5；KB13 §9；v12 P26–28",
    "kind": "既有靜態研究與教學概念",
    "note": "2686 的狀態與靜態 skip 機制相容，但無同筆 HTTP、有效 flag 或完整 Runtime Trace，不能斷言根因或所有 Reject 均留 Task。其他服務可能間接操作。",
    "inp": "",
    "out": "",
    "extra": ""
  },
  "reject2686": {
    "tech": "DEV 2686 · HBC_TXN_DTL / HBC_TXN_AUTH_QUEUE_AUTHRZ_DTL / BOA_ACT_HI_TASKINST",
    "source": "KB19 §7；KB36；2026-11-26 DEV 快照、11/30 重查（v12 P28–29）",
    "kind": "既有 DEV 歷史觀察",
    "note": "歷史觀測非本輪 SQL；未取得完整 HTTP/BFF/BAR/Host trace，不能由結果判定實際 skip flag、所有 Reject 或清理策略。",
    "inp": "",
    "out": "",
    "extra": "",
    "examples": [
      {
        "title": "同一筆交易的三種狀態",
        "columns": [
          "機制",
          "2686 歷史觀察"
        ],
        "rows": [
          [
            "Queue",
            "ACTION_VAL=2 · Rejected"
          ],
          [
            "EJ",
            "STATUS_VAL=3 · Rejected"
          ],
          [
            "User BPM",
            "BOA_UTLC_USR_PRCSS_001 v146 · authorization Open"
          ],
          [
            "Task",
            "ASSIGNEE_ / END_TIME_ 為 NULL（11/30）"
          ]
        ],
        "note": "2026-11-26 快照及 11/30 既有重查；未重新查詢。"
      }
    ]
  },
  "rejectCompare": {
    "tech": "BFF v187 · User BPM v146 · Queue / EJ",
    "source": "KB19 §§2、4–7；v12 P29–30；DEV 2144／2686／2725",
    "kind": "既有靜態研究與教學概念",
    "note": "對照正常選定路徑及歷史例子，不將觀測視為所有交易固定結果。",
    "inp": "",
    "out": "",
    "extra": "",
    "examples": [
      {
        "title": "正常編排與已觀測結果",
        "columns": [
          "動作",
          "明示 BFF Navigate",
          "Queue／EJ 歷史例",
          "User BPM 歷史例"
        ],
        "rows": [
          [
            "Approve 最終",
            "無",
            "1／6（2144 第三輪、2725）",
            "authorization Open"
          ],
          [
            "Send Back",
            "有 BPM008",
            "6／退回（2144 前兩輪）",
            "舊 Task 完成、新 Maker Task"
          ],
          [
            "Reject",
            "無",
            "2／3（2686）",
            "authorization Open"
          ]
        ],
        "note": "Approve no、業務例外與未驗證情境不套用最終核准例；無明示 Navigate 不代表無間接引擎操作。"
      }
    ]
  }
});
