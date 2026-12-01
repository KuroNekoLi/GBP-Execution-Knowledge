registerData("evidence/lifecycle", {
  "makerLifecycle": {
    "tech": "Initialize / Navigate / Summary",
    "source": "User BPM v146；KB10 §1.1–1.4；既有 Maker–Checker Master P44–45；v12 P01、P05",
    "kind": "既有研究與教學概念",
    "note": "主圖選取新交易、需核決、Checker 最終 Approve 無例外的教學情境。不是逐筆 HTTP trace。",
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
    "source": "KB19 §2、§7；KB36；2026-11-30 DEV 2144／2725；v12 P21、P28–30",
    "kind": "既有研究與教學概念",
    "note": "BFF End 不是 User BPM End。2144／2725 既有觀察 Queue Approved、EJ Completed、authorization 仍 Open；不代表所有 Approve。未取得完整 Host commit 或同筆 Runtime Trace。",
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
      }
    ]
  }
});
