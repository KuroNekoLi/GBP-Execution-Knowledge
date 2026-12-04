registerData("evidence/sendback", {
  "sendBackFindTask": {
    "tech": "WFMSRV0023 · process_bar_018",
    "source": "KB19 §§4–5；User BPM v146；v12 P22–23",
    "kind": "既有研究與教學概念",
    "note": "currentTaskId=authorization 是工作定義識別，不是 Activiti Task UUID；須確認既有流程與待辦。",
    "inp": "交易與流程識別",
    "out": "目前工作點及待辦",
    "extra": "",
    "execution": {
      "layer": "bar",
      "effects": [],
      "basis": "所選正常成功路徑；依既有版本靜態配置與歷史觀察，不代表每筆交易的固定執行。"
    }
  },
  "sendBackVariables": {
    "tech": "DefaultBarBpmRqTransform · WFMSRV0027",
    "source": "KB19 §§4–5；User BPM v146；v12 P22–23",
    "kind": "既有研究與教學概念",
    "note": "BFF URI guard 依 /transaction/authorize；不能把 payload 等同引擎已持久化。Save 亦可能帶同類欄位，須查實際讀取。",
    "inp": "",
    "out": "authorizerAction=sendBack、direction=forward、currentTaskId=authorization 等",
    "extra": "",
    "execution": {
      "layer": "bar",
      "effects": [],
      "basis": "所選正常成功路徑；依既有版本靜態配置與歷史觀察，不代表每筆交易的固定執行。"
    }
  },
  "sendBackComplete": {
    "tech": "WFMSRV0022 · ChannelsBpmManager.claimCompleteAndFindNext",
    "source": "KB19 §§4–5；User BPM v146；v12 P22–23",
    "kind": "既有研究與教學概念",
    "note": "Claim 與 Complete 不同；並非每次 Complete 都須重新 Claim。Queue Claim 不是 Activiti Claim。DEV 的 80 筆已結束、有 Assignee 的歷史 Task 對照 80 次 Send Back Audit，非所有交易的普遍規則。",
    "inp": "",
    "out": "舊 Task 結束，沿用 Process Instance",
    "extra": "",
    "execution": {
      "layer": "bar",
      "effects": [
        "bpm-advance"
      ],
      "basis": "所選正常成功路徑；依既有版本靜態配置與歷史觀察，不代表每筆交易的固定執行。",
      "conditional": [
        "bpm-advance"
      ]
    },
    "examples": [
      {
        "title": "2026-11-30 DEV Task／Audit 配對",
        "columns": [
          "統計母體",
          "既有觀察"
        ],
        "rows": [
          [
            "authorization 歷史 Task",
            "847；767 Open 且無 Assignee；80 有 Assignee 且結束"
          ],
          [
            "Send Back 配對",
            "80／80 有 Assignee 的 Task 對應退回 Audit，接續 Maker"
          ],
          [
            "反向 Audit",
            "476 Approve、150 Reject、80 Send Back；配對有 Assignee Task 為 0／0／80"
          ]
        ],
        "note": "Task 與 Audit 是不同統計單位；不代表所有 Approve／Reject 都 Open，也不證明個案根因。"
      }
    ]
  },
  "sendBackDestination": {
    "tech": "User BPM v146 · menuInitiation gateway",
    "source": "KB19 §§4–5；User BPM v146；v12 P22–23",
    "kind": "既有研究與教學概念",
    "note": "yes→captureForm；no→initiate；不代表人工選擇會修改真實 BPM 變數。未知或其他 BPMN 未建模。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bar",
      "effects": [],
      "basis": "所選正常成功路徑；依既有版本靜態配置與歷史觀察，不代表每筆交易的固定執行。"
    },
    "system": "activiti"
  },
  "sendBackCapture": {
    "tech": "captureForm User Task",
    "source": "KB19 §§4–5；User BPM v146；v12 P22–23",
    "kind": "既有研究與教學概念",
    "note": "是同一 Instance 中的新 Task，不是恢復舊 Task ID；2144 前兩次退回觀察到此目的地。",
    "inp": "",
    "out": "新的 Maker Task",
    "extra": "",
    "execution": {
      "layer": "bar",
      "effects": [],
      "basis": "所選正常成功路徑；依既有版本靜態配置與歷史觀察，不代表每筆交易的固定執行。"
    },
    "system": "activiti"
  },
  "sendBackInitiate": {
    "tech": "initiate User Task",
    "source": "KB19 §§4–5；User BPM v146；v12 P22–23",
    "kind": "既有研究與教學概念",
    "note": "沿用原 Instance；不是重新呼叫 Initialize 建立新 Instance。此為已查模型分支，未提供同筆個案 Trace。",
    "inp": "",
    "out": "新的 Maker Task",
    "extra": "",
    "execution": {
      "layer": "bar",
      "effects": [],
      "basis": "所選正常成功路徑；依既有版本靜態配置與歷史觀察，不代表每筆交易的固定執行。"
    },
    "system": "activiti"
  },
  "makerRework": {
    "tech": "人工接續 · Resume / Next / Confirm",
    "source": "v12 P24；Maker–Checker Master (20261125-055111) P161；KB10 §19.2–19.3",
    "kind": "既有研究與教學概念",
    "note": "人工作業可延後或不發生；不是 BOA_USR_019 自動呼叫 Resume。示意正常重新送審路徑。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "business",
      "effects": [],
      "basis": "所選正常成功路徑；依既有版本靜態配置與歷史觀察，不代表每筆交易的固定執行。"
    }
  },
  "makerFindReturned": {
    "tech": "My Queue · EJ 交易識別",
    "source": "v12 P24；Maker–Checker Master (20261125-055111) P161；KB10 §19.2–19.3",
    "kind": "既有研究與教學概念",
    "note": "需符合畫面及工作存取條件；不保證所有退回都使用同一 UI。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "business",
      "effects": [],
      "basis": "所選正常成功路徑；依既有版本靜態配置與歷史觀察，不代表每筆交易的固定執行。"
    }
  },
  "makerResume": {
    "tech": "resume_view · Task Resume / Task View",
    "source": "v12 P24；Maker–Checker Master (20261125-055111) P161；KB10 §19.2–19.3",
    "kind": "既有研究與教學概念",
    "note": "不將 Resume 當作新建或完成 Task；實際回應依工作位置。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "business",
      "effects": [],
      "basis": "所選正常成功路徑；依既有版本靜態配置與歷史觀察，不代表每筆交易的固定執行。"
    }
  },
  "makerRestore": {
    "tech": "formKey / formData · WorkFlowID",
    "source": "v12 P24；Maker–Checker Master (20261125-055111) P161；KB10 §19.2–19.3",
    "kind": "既有研究與教學概念",
    "note": "淨值維護案例的 WorkFlowID=transactionId；不是 Process Instance ID。缺失表單或其他自訂畫面另查。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "business",
      "effects": [],
      "basis": "所選正常成功路徑；依既有版本靜態配置與歷史觀察，不代表每筆交易的固定執行。"
    }
  },
  "makerEditReturned": {
    "tech": "Maker form / Next",
    "source": "v12 P24；Maker–Checker Master (20261125-055111) P161；KB10 §19.2–19.3",
    "kind": "既有研究與教學概念",
    "note": "歷史資料未證明每次退回實際修改了哪些欄位。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "business",
      "effects": [],
      "basis": "所選正常成功路徑；依既有版本靜態配置與歷史觀察，不代表每筆交易的固定執行。"
    }
  },
  "makerNextEntry": {
    "tech": "PreSubmit · Navigate / Initialize · process_bar_016",
    "source": "v12 P24；Maker–Checker Master (20261125-055111) P161；KB10 §19.2–19.3",
    "kind": "既有研究與教學概念",
    "note": "不是必經兩支 API，也不保證 EJ 9→10 時點。已查淨值維護 PreSubmit 可在 WorkFlowID 存在且狀態9/10時保留 chnlTransactionId、清除 WorkFlowID；BAR Initialize 依 request model ID 非0且 navigate=true 走 send_back_maker，而非直接依 EJ9。其他前端流程另核。",
    "inp": "",
    "out": "正常教學路徑至 summary",
    "extra": "",
    "examples": [
      {
        "title": "接續入口（既有前端與 BAR 研究）",
        "columns": [
          "情境",
          "入口",
          "責任"
        ],
        "rows": [
          [
            "WorkFlowID 仍存在",
            "Navigate",
            "接續既有流程"
          ],
          [
            "WorkFlowID 空值",
            "Initialize",
            "BAR 依 request 條件分流"
          ],
          [
            "非0交易ID且 navigate=true",
            "send_back_maker",
            "接續既有工作"
          ]
        ],
        "note": "前兩列為已查淨值維護畫面條件；未實測完整 Resume→Next Trace。"
      }
    ],
    "execution": {
      "layer": "business",
      "effects": [],
      "basis": "所選正常成功路徑；依既有版本靜態配置與歷史觀察，不代表每筆交易的固定執行。"
    }
  },
  "sendBackRound": {
    "tech": "Confirm · Queue Regeneration · DEV 2144",
    "source": "v12 P25；KB30 §3、KB31 §4（v12 講稿所引用）；2026-11-30 歷史觀察",
    "kind": "既有研究與教學概念",
    "note": "同一 EJ、同一 Instance；三輪不等於三位 Checker。舊 Queue 可保留，不證明所有舊核准都排除；未證明 Host Commit 或 Matrix 失配恢復。",
    "inp": "",
    "out": "",
    "extra": "",
    "examples": [
      {
        "title": "DEV 2144：三次核決輪次",
        "columns": [
          "輪次",
          "Queue / Detail",
          "Audit",
          "User BPM"
        ],
        "rows": [
          [
            "1",
            "1006 / 966",
            "3→7→6",
            "authorization 結束 → captureForm"
          ],
          [
            "2",
            "1007 / 967",
            "3→7→6",
            "authorization 結束 → captureForm"
          ],
          [
            "3",
            "1008 / 968",
            "3→7→1",
            "authorization 仍 Open；EJ6"
          ]
        ],
        "note": "2026-10-19 歷史紀錄，11/30 重查第三輪 Task 的 ASSIGNEE_/CLAIM_TIME_/END_TIME_ 均 NULL；非即時 SQL。"
      }
    ],
    "execution": {
      "layer": "business",
      "effects": [],
      "basis": "所選正常成功路徑；依既有版本靜態配置與歷史觀察，不代表每筆交易的固定執行。"
    }
  }
});
