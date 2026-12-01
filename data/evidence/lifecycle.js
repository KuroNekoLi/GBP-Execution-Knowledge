registerData("evidence/lifecycle", {
  "makerLifecycle": {
    "tech": "Initialize / Navigate / Summary",
    "source": "User BPM v146；KB10 §1.1–1.4；既有 Maker–Checker Master P44–45；v12 P01、P05",
    "kind": "既有研究與教學概念",
    "note": "新交易、需核決教學情境；Checker 動作由選路控制。非逐筆 HTTP trace。",
    "inp": "",
    "out": "Maker 可確認交易",
    "extra": "",
    "execution": {
      "layer": "business",
      "effects": [],
      "basis": "本格呈現選定業務情境，不代表每次皆執行相同 API。"
    }
  },
  "makerInitialize": {
    "tech": "Initialize · process_bar_016",
    "source": "User BPM v146；KB10 §1.1–1.4；既有 Maker–Checker Master P44–45；v12 P01、P05",
    "kind": "既有研究與教學概念",
    "note": "新交易路徑；Resume 與 send_back_maker 會接續既有流程，不應推論每次 Initialize 都新建 Instance。",
    "inp": "",
    "out": "流程位置與交易識別",
    "extra": "",
    "execution": {
      "layer": "business",
      "effects": [],
      "basis": "本格呈現選定業務情境，不代表每次皆執行相同 API。"
    }
  },
  "makerForm": {
    "tech": "captureForm · Save / Navigate",
    "source": "User BPM v146；KB10 §1.1–1.4；既有 Maker–Checker Master P44–45；v12 P01、P05",
    "kind": "既有研究與教學概念",
    "note": "Save 非強制獨立步驟；已建立流程的 Save 不完成目前 Task。",
    "inp": "表單資料",
    "out": "已填寫的交易內容",
    "extra": "",
    "execution": {
      "layer": "business",
      "effects": [],
      "basis": "本格呈現選定業務情境，不代表每次皆執行相同 API。"
    }
  },
  "makerSummary": {
    "tech": "Navigate · summary",
    "source": "User BPM v146；KB10 §1.1–1.4；既有 Maker–Checker Master P44–45；v12 P01、P05",
    "kind": "既有研究與教學概念",
    "note": "本例採具有 summary 的正常 BPMN 路徑；自訂 N-Step 與其他導航方向需另核對。",
    "inp": "",
    "out": "summary Task",
    "extra": "",
    "execution": {
      "layer": "business",
      "effects": [],
      "basis": "本格呈現選定業務情境，不代表每次皆執行相同 API。"
    }
  },
  "lifecycleReview": {
    "tech": "Queue / EJ / User BPM",
    "source": "KB19 §2、§7；KB36；2026-11-30 DEV 2144／2725；v12 P21、P28–30；GBP Authorization Matrix v12（概念教材）",
    "kind": "既有研究與教學概念",
    "note": "下表為不同動作的歷史觀測，不隨畫布切換而變成實際交易結果。BFF End 不等於 User BPM End。未取得完整同筆 Runtime Trace。",
    "inp": "",
    "out": "",
    "extra": "",
    "examples": [
      {
        "title": "DEV 歷史觀察（2144／2725）",
        "columns": [
          "機制",
          "觀察結果"
        ],
        "rows": [
          [
            "Authorization Queue",
            "Approved（ACTION_VAL=1）"
          ],
          [
            "EJ",
            "Completed（STATUS_VAL=6）"
          ],
          [
            "User BPM",
            "authorization 仍 Open"
          ]
        ],
        "note": "三種狀態分別驗證；非即時查詢。"
      },
      {
        "title": "其他既有觀察",
        "columns": [
          "情境",
          "Queue／EJ",
          "User BPM"
        ],
        "rows": [
          [
            "Send Back（2144 前兩輪）",
            "6／退回",
            "舊 authorization 完成，接續 Maker"
          ],
          [
            "Reject（2686）",
            "2／3",
            "authorization 仍 Open"
          ],
          [
            "Approve no／未知",
            "未提供本情境個案",
            "不推定完成"
          ]
        ],
        "note": "歷史案例與未驗證情境分開；非即時 SQL。"
      }
    ]
  },
  "architectureRoles": {
    "tech": "Authorization Matrix / Authorization Queue / Electronic Journal / User BPM",
    "source": "KB19；KB28 §1–2；KB31；User BPM v146；GBP Authorization Matrix v12（概念教材）",
    "kind": "既有研究與教學概念",
    "note": "同一 BPMN 位置可套用不同核決政策；Matrix 不直接完成 Activiti Task，BFF End 也不等於 User BPM End。",
    "inp": "",
    "out": "",
    "extra": "",
    "examples": [
      {
        "title": "四種機制的責任",
        "columns": [
          "機制",
          "回答的問題",
          "資料／效果"
        ],
        "rows": [
          [
            "Matrix",
            "誰符合資格、需要多少人？",
            "Slab、Path、Stage、Level、Count"
          ],
          [
            "Queue",
            "誰可接手、目前核決結果？",
            "Master / Detail、ACTION_VAL"
          ],
          [
            "EJ",
            "交易內容與業務狀態？",
            "交易資料、STATUS_VAL"
          ],
          [
            "User BPM",
            "目前流程位置？",
            "Process Instance、Task"
          ]
        ],
        "note": "以責任區分資料，不是服務執行順序。"
      },
      {
        "title": "兩次主要交接",
        "columns": [
          "時點",
          "BFF／BAR 協調"
        ],
        "rows": [
          [
            "Maker 送審",
            "取得政策 → 建立 Queue → 依 BPMN 導航至 authorization"
          ],
          [
            "Checker 決策",
            "依動作檢核、更新核決與 EJ、按需要進行流程導航"
          ]
        ],
        "note": "正常需核決的選定路徑；分支與提交邊界依研究證據。"
      }
    ]
  },
  "fourEye": {
    "tech": "4-Eye / N-Eye / N-Step",
    "source": "KB28 §1、§6；KB30 Recovery 補證；KB32；GBP Authorization Matrix v12（概念教材）",
    "kind": "既有研究與教學概念",
    "note": "TXN-001 教學假設為禁止自核、精確 Level 2 且其他資格符合；6-Eye 等延伸模式不能只用 Queue 筆數判定獨立自然人。未全面驗證所有 API 權限與多階實作。",
    "inp": "",
    "out": "",
    "extra": "",
    "examples": [
      {
        "title": "不同維度",
        "columns": [
          "維度",
          "本例",
          "不要混淆"
        ],
        "rows": [
          [
            "N-Step",
            "captureForm → summary → authorization",
            "流程位置與步驟數"
          ],
          [
            "4-Eye",
            "Maker A + Checker B 或 D 其中一位",
            "兩個獨立角色，不是兩個步驟"
          ],
          [
            "多輪核決",
            "退回後再 Confirm",
            "多個 Queue／Task 不等於多人核決"
          ]
        ],
        "note": "候選人數、實際核決者數量、階段數與核決輪次必須區分。"
      }
    ]
  }
});
