registerData("evidence/checker", {
  "checker": {
    "tech": "Checker",
    "source": "GBP_P21_P22_Checker_Queue_View_Claim_Interactive.html · P21–22；GBP_KB_23 §2、§6–6.3；CodePilot MCP · GBP KB_19_Checker與BFF的BPM執行責任分工 §2–6；MC_003_Checker_V1_V2_Complete_BPMN_Explorer.html · MODELS.v187",
    "kind": "既有版本靜態研究",
    "note": "選定情境：需要認領；核決提交在下一個母流程步驟。View／Claim 順序及是否需要獨立 Claim 依配置。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "business",
      "effects": [],
      "basis": "以 Checker 使用者操作為觀察點。"
    },
    "examples": [
      {
        "title": "接手交易的四個問題",
        "columns": [
          "操作",
          "目的"
        ],
        "rows": [
          [
            "Queue",
            "有哪些工作與我相關？"
          ],
          [
            "View",
            "Maker 填了什麼？目前可做什麼？"
          ],
          [
            "Claim",
            "我要接手這筆工作"
          ],
          [
            "Authorize",
            "提交核准、退回或拒絕決定"
          ]
        ],
        "note": "教學順序；實際 View／Claim 次序及是否需獨立 Claim 依配置。"
      }
    ]
  },
  "checkerQueue": {
    "tech": "Queue Search · My / Pool",
    "source": "GBP_P21_P22_Checker_Queue_View_Claim_Interactive.html · P21–22；GBP_KB_23 §2、§6–6.3；GBP Authorization Matrix v12（概念教材）",
    "kind": "既有版本靜態研究",
    "note": "My／Pool 可能重疊；依 HQL 分支、配置、角色與組織條件不同。Level 可能精確或區間比對，案例只假設精確 Level 2。清單可見性不是完整 Claim／Approve API 授權證據。",
    "inp": "",
    "out": "待核決交易清單",
    "extra": "",
    "execution": {
      "layer": "business",
      "effects": [
        "queue-read"
      ],
      "basis": "Checker 從 My／Pool 清單查詢可處理的工作。"
    },
    "examples": [
      {
        "title": "清單的業務問題",
        "columns": [
          "清單",
          "目的",
          "不代表"
        ],
        "rows": [
          [
            "My Queue",
            "個人或指定工作",
            "一定全部 Claimed"
          ],
          [
            "Pool Queue",
            "可能由我接手的候選工作",
            "一定只含 Pending"
          ]
        ],
        "note": "查詢依配置及分支，兩種清單可能重疊。"
      },
      {
        "title": "為什麼不能只查 ACTION_VAL=3？",
        "columns": [
          "資料來源",
          "檢核資訊"
        ],
        "rows": [
          [
            "Queue",
            "狀態、Level、指定人員、組織"
          ],
          [
            "EJ",
            "原 Maker、業務狀態"
          ],
          [
            "登入者",
            "使用者 ID、Level、組織"
          ]
        ],
        "note": "只查 Pending 會漏掉已認領工作，亦不能單靠狀態排除原 Maker、不符資格或不適合操作的交易。這是概念篩選維度，非固定 SQL 條件。"
      }
    ]
  },
  "checkerView": {
    "tech": "BOA_AUTH_004",
    "source": "GBP_P21_P22_Checker_Queue_View_Claim_Interactive.html · P21–22；GBP_KB_23 §2、§6–6.3",
    "kind": "既有版本靜態研究",
    "note": "",
    "inp": "已選擇的交易",
    "out": "核決詳情與操作旗標",
    "extra": "",
    "execution": {
      "layer": "business",
      "effects": [],
      "basis": "以 Checker 使用者操作為觀察點。"
    }
  },
  "checkerClaim": {
    "tech": "BOA_AUTH_007 · /authorization/queue/claimOrUnclaim",
    "source": "CodePilot MCP · GBP_KB_36_Claim_Task_Ownership_Enforcement.md v3 §§3–8；GBP P21–22 教材；2026-11-30 DEV 2741；GBP Authorization Matrix v12（概念教材）",
    "kind": "既有版本靜態研究",
    "note": "Queue Claim／Unclaim 與 Activiti Task Claim 為不同機制。一般已查路徑未見明示獨立 Activiti Claim；不是所有部署必然不聯動。",
    "inp": "交易與待處理工作",
    "out": "依操作條件更新工作分派",
    "extra": "",
    "execution": {
      "layer": "business",
      "effects": [
        "queue-assign"
      ],
      "basis": "選取需要認領的情境；業務 Queue 分派給處理者。Activiti Task 的認領另有機制。"
    }
  },
  "checkerApprove": {
    "tech": "POST /transaction/authorize · 6039 / POST /transaction/v2/authorize · 6097",
    "source": "CodePilot MCP · GBP KB_19_Checker與BFF的BPM執行責任分工 §2–6；MC_003_Checker_V1_V2_Complete_BPMN_Explorer.html · MODELS.v187；2026-12-03 BARGADEV20 URI Mapping 查證；保存 MODELS.v2",
    "kind": "既有版本靜態研究",
    "note": "兩種 API 不是連續呼叫；預設 OP2 各自指向 BOA_UTLC_SRVC_PRCSS_003 v187 與 BOA_UTLC_SRVC_PRCSS_003_v2 v2。實際交易 API 選擇依配置，不能由本教學推定。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "這一格概括歷史 v187 的 BFF 編排；實際服務和各項寫入可在子步驟查看。"
    }
  },
  "approvePrepare": {
    "tech": "BOA_EJ_006",
    "source": "CodePilot MCP · GBP KB_19_Checker與BFF的BPM執行責任分工 §2–6；MC_003_Checker_V1_V2_Complete_BPMN_Explorer.html · MODELS.v187",
    "kind": "既有版本靜態研究",
    "note": "",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "標記 v187 模型上安排此服務的位置。外部業務結果須再查該交易的配置及執行證據。"
    }
  },
  "approveFetch": {
    "tech": "BOA_EJ_001",
    "source": "CodePilot MCP · GBP KB_19_Checker與BFF的BPM執行責任分工 §2–6；MC_003_Checker_V1_V2_Complete_BPMN_Explorer.html · MODELS.v187；CodePilot GBP KB24 §1–7 · BFF 5.1.4 與 Checker v187",
    "kind": "既有版本靜態研究",
    "note": "",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "call",
      "effects": [
        "ej-read"
      ],
      "basis": "BOA_EJ_001 呼叫 BAR /ej/detail/view，讀取該筆交易詳情。"
    }
  },
  "approveRekey": {
    "tech": "BOA_REKEY_002",
    "source": "CodePilot MCP · GBP KB_19_Checker與BFF的BPM執行責任分工 §2–6；MC_003_Checker_V1_V2_Complete_BPMN_Explorer.html · MODELS.v187",
    "kind": "既有版本靜態研究",
    "note": "本圖沿 rekeyValidated=yes 的後續路徑。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "標記 v187 模型上安排此服務的位置。外部業務結果須再查該交易的配置及執行證據。"
    }
  },
  "approveDecide": {
    "tech": "BOA_EJ_019",
    "source": "CodePilot MCP · GBP KB_19_Checker與BFF的BPM執行責任分工 §2–6；MC_003_Checker_V1_V2_Complete_BPMN_Explorer.html · MODELS.v187",
    "kind": "既有版本靜態研究",
    "note": "BFF v187：approve → AUTH010；reject → OP4；sendBack → OP5。",
    "inp": "Checker 提交的核決動作",
    "out": "authorizerAction=approve／sendBack／reject（依所選動作）",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "標記 v187 模型上安排此服務的位置。外部業務結果須再查該交易的配置及執行證據。"
    }
  },
  "approveCheck": {
    "tech": "BOA_AUTH_010",
    "source": "CodePilot MCP · GBP KB_19 §2–6；GBP KB28 v2 §§6–7；BAR process_business_arch_rest.xml · process_bar_033；v12 P16–19",
    "kind": "既有版本靜態研究",
    "note": "此服務做完成判斷。後續的 BOA_AUTH_008 處理核決結果，User BPM 是否結束另查。",
    "inp": "交易、核決上下文及目前 Queue",
    "out": "正常 authCompleted Boolean，映射為 approvalCompleted 字串",
    "extra": "",
    "execution": {
      "layer": "call",
      "effects": [],
      "basis": "BOA_AUTH_010 呼叫 BAR /authorization/can/auth-completed，判斷核決要求是否滿足。"
    }
  },
  "approveCheckFetch": {
    "tech": "process_bar_033",
    "source": "CodePilot MCP · GBP KB_19 §2–6；GBP KB28 v2 §§6–7；BAR process_business_arch_rest.xml · process_bar_033；GBP_Authorization_Matrix_HTML05_P20_P23.html · P21",
    "kind": "既有版本靜態研究",
    "note": "",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bar",
      "effects": [
        "ej-read"
      ],
      "basis": "BAR 的 FetchTransactionDetails 讀取電子交易日誌，提供下一步判斷。"
    }
  },
  "approveCheckAllowed": {
    "tech": "AuthorizationOperationAllowedCheckDecider",
    "source": "CodePilot MCP · GBP KB_19 §2–6；GBP KB28 v2 §§6–7；BAR process_business_arch_rest.xml · process_bar_033；CodePilot MCP · GBP KB_24 §1–7、KB25 修正",
    "kind": "既有版本靜態研究",
    "note": "圖中接續符合操作條件的一般核決。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bar",
      "effects": [],
      "basis": "process_bar_033 在 BAR 檢查操作條件與剩餘核決要求。"
    }
  },
  "approveRemaining": {
    "tech": "getNextAuthorizerLevels()",
    "source": "CodePilot MCP · GBP KB_19 §2–6；GBP KB28 v2 §§6–7；BAR process_business_arch_rest.xml · process_bar_033；KB26 §6；KB32 §§2–3；v12 P17–18",
    "kind": "既有版本靜態研究",
    "note": "一般交易 BB_0001；此處是讀取及規則運算，不能因服務名稱含 Update 就認定已寫入本次 Approved。",
    "inp": "",
    "out": "",
    "extra": "<div class=\"policy-diagram\" role=\"img\" aria-label=\"概念資料流；Stage／Path 不是獨立 API。\"><div class=\"policy-stage\"><strong>Queue 運算輸入</strong><span>目前符合 DAO 條件的資料列</span></div><span class=\"policy-arrow\" aria-hidden=\"true\">↓</span><div class=\"policy-stage\"><strong>Stage 計算</strong><span>比較 Matrix 要求人數與符合條件列數</span></div><span class=\"policy-arrow\" aria-hidden=\"true\">↓</span><div class=\"policy-stage\"><strong>Path 計算</strong><span>依 Stage 結果判斷是否需要後續核決</span></div><span class=\"policy-arrow\" aria-hidden=\"true\">↓</span><div class=\"policy-stage\"><strong>回傳運算結果</strong><span>供 BAR 的整體完成條件使用</span></div></div><p class=\"muted\">概念資料流；Stage／Path 不是獨立 API。</p>",
    "execution": {
      "layer": "bar",
      "effects": [],
      "basis": "process_bar_033 在 BAR 檢查操作條件與剩餘核決要求。"
    }
  },
  "approveCheckResult": {
    "tech": "AuthorizationCompletedCheckTransformer · authCompleted → approvalCompleted",
    "source": "CodePilot MCP · GBP KB_19 §2–6；GBP KB28 v2 §§6–7；BAR process_business_arch_rest.xml · process_bar_033",
    "kind": "既有版本靜態研究",
    "note": "正常回應 true/false 對應 yes/no。缺 response/body 可回空 Map；未知情境停止展示，非實際終止指令或 no。",
    "inp": "BAR 正常 Boolean 回應",
    "out": "approvalCompleted=yes 或 no（正常回應）",
    "extra": "<div class=\"policy-diagram\" role=\"img\" aria-label=\"正常回應的欄位映射，不代表實際核決寫入或 User Task Complete。\"><div class=\"policy-stage\"><strong>BAR 回應</strong><span>authCompleted: true / false</span></div><span class=\"policy-arrow\" aria-hidden=\"true\">↓</span><div class=\"policy-stage\"><strong>BFF 轉換</strong><span>approvalCompleted: yes / no</span></div><span class=\"policy-arrow\" aria-hidden=\"true\">↓</span><div class=\"policy-stage\"><strong>選擇服務分支</strong><span>yes → OP3；no → AUTH008_1</span></div></div><p class=\"muted\">正常回應的欄位映射，不代表實際核決寫入或 User Task Complete。</p>",
    "execution": {
      "layer": "response",
      "effects": [],
      "basis": "BAR 回傳 authCompleted，BFF 轉成 approvalCompleted 供後續分支使用。"
    },
    "examples": [
      {
        "title": "BFF 分流",
        "columns": [
          "BAR 回應",
          "BFF 值",
          "後續"
        ],
        "rows": [
          [
            "true",
            "yes",
            "OP3 → OP10 → Save → AUTH008_2"
          ],
          [
            "false",
            "no",
            "AUTH008_1 → 非退回後續"
          ],
          [
            "缺失／錯誤",
            "待查（教學）",
            "不推定 no；停止展示"
          ]
        ],
        "note": "缺 response/body 可回空 Map；待查不是實際 BPMN 參數。"
      }
    ]
  },
  "approveFinal": {
    "tech": "approvalCompleted=yes",
    "source": "CodePilot MCP · GBP KB_19_Checker與BFF的BPM執行責任分工 §2–6；MC_003_Checker_V1_V2_Complete_BPMN_Explorer.html · MODELS.v187；CodePilot MCP · GBP_KB_20_Approve_Reject後的User_BPM終止機制 §2–5",
    "kind": "既有版本靜態研究",
    "note": "approvalCompleted=no 的替代路徑進入 BOA_AUTH_008_1，不經這組 OP3／OP10／Save。實際業務服務由交易映射決定。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "這一格概括歷史 v187 的 BFF 編排；實際服務和各項寫入可在子步驟查看。"
    }
  },
  "approveOp3": {
    "tech": "OPType 3",
    "source": "CodePilot MCP · GBP KB_19_Checker與BFF的BPM執行責任分工 §2–6；MC_003_Checker_V1_V2_Complete_BPMN_Explorer.html · MODELS.v187；CodePilot MCP · GBP_KB_20_Approve_Reject後的User_BPM終止機制 §2–5；KB33；v12 P20",
    "kind": "既有版本靜態研究",
    "note": "各交易映射可能不同。歷史 HTTP 成功本身不能證明 Host 完成提交。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "標記 v187 模型上安排此服務的位置。外部業務結果須再查該交易的配置及執行證據。"
    },
    "examples": [
      {
        "title": "交易專屬配置的既有案例",
        "columns": [
          "交易／代碼",
          "靜態 Mapping"
        ],
        "rows": [
          [
            "2725／530151",
            "springsInvoker.sio-twct-4017-checker.json"
          ],
          [
            "API",
            "PATCH /v2/sidci-order/modify-ipnet-nav"
          ],
          [
            "輸入來源",
            "EJ captureForm：order-reference、nav-value、record-date、instrument-short-name"
          ]
        ],
        "note": "KB33 與 v12 P20；非 Host Commit 或同筆完整 Runtime Trace 證明。"
      }
    ]
  },
  "approveOp10": {
    "tech": "OPType 10",
    "source": "CodePilot MCP · GBP KB_19_Checker與BFF的BPM執行責任分工 §2–6；MC_003_Checker_V1_V2_Complete_BPMN_Explorer.html · MODELS.v187；CodePilot MCP · GBP_KB_20_Approve_Reject後的User_BPM終止機制 §2–5；2026-12-03 BARGADEV20 Oracle 唯讀重查：BOA_URIS / BOA_URI_TXN_BPM_PROCESS_MPNG / BOA_ACT_RE_PROCDEF / BOA_ACT_GE_BYTEARRAY；XMLTABLE",
    "kind": "既有版本靜態研究",
    "note": "保存的 BPMN 有此節點。歷史 DEV 樣本未證實個別交易配置或執行了 OP10。 2026-12-03 Oracle 統計 URI 6039 無 OP10 Mapping；缺少配置的 framework 行為未驗。",
    "inp": "核准服務結果（實際欄位待驗）",
    "out": "供後續 Set BizAttributes 使用的結果（實際 Mapping 待驗）",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "標記 v187 模型上安排此服務的位置。外部業務結果須再查該交易的配置及執行證據。"
    }
  },
  "approveSave": {
    "tech": "BOA_BPM_009 · Save",
    "source": "CodePilot MCP · GBP KB_19_Checker與BFF的BPM執行責任分工 §2–6；MC_003_Checker_V1_V2_Complete_BPMN_Explorer.html · MODELS.v187；CodePilot MCP · GBP KB_21 BAR User BPM Lifecycle Integration §§1–8；CodePilot GBP KB15 §20 · BAR 9.8.2.6 process_bar_020，XML 453–476",
    "kind": "既有版本靜態研究",
    "note": "Save 流程沒有 Task Complete。不能由這一步推定 authorization Task 已結束。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "call",
      "effects": [
        "form-save",
        "ej-write"
      ],
      "basis": "在 v187 最終核准路徑，BAR Save 保存表單與業務屬性，並依驗證條件更新 EJ，保留原狀態。這支流程沒有完成當前 User Task 的操作。",
      "conditional": [
        "ej-write"
      ]
    }
  },
  "approveBar": {
    "tech": "BOA_AUTH_008_2",
    "source": "CodePilot MCP · GBP KB_19_Checker與BFF的BPM執行責任分工 §2–6；MC_003_Checker_V1_V2_Complete_BPMN_Explorer.html · MODELS.v187；CodePilot MCP · GBP KB_24 §1–7、KB38；CodePilot GBP KB24 §1–7、KB38 · BAR 9.8.2.6 Common Stack 3 flow_1.0.2、flow_5.2；v12 P20–21",
    "kind": "既有版本靜態研究",
    "note": "BAR 的 Queue／EJ 更新與 User BPM 完成由不同條件控制。REST skipBpm 的個案實際效果須另核對。",
    "inp": "已選定的核決動作與交易上下文",
    "out": "依條件更新 Queue／EJ 及核決後續處理",
    "extra": "",
    "execution": {
      "layer": "call",
      "effects": [
        "queue-write",
        "ej-write"
      ],
      "basis": "在 Stack 3，狀態檢查通過才更新 Queue；進入 flow_5.2 時可更新 EJ。REST skipBpm 可略過完成 User Task 的服務，個案實際分支須另查。",
      "conditional": [
        "queue-write",
        "ej-write"
      ]
    }
  },
  "approveException": {
    "tech": "BOA_AUTH_003",
    "source": "CodePilot MCP · GBP KB_19_Checker與BFF的BPM執行責任分工 §2–6；MC_003_Checker_V1_V2_Complete_BPMN_Explorer.html · MODELS.v187",
    "kind": "既有版本靜態研究",
    "note": "已確認歷史 v187 兩條出口；未知值只在教學畫布停止展示。業務例外實際寫入與欄位未完全驗證。",
    "inp": "",
    "out": "exceptionRaised=yes / no",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "標記 v187 模型上安排此服務的位置。外部業務結果須再查該交易的配置及執行證據。"
    }
  },
  "approveNotify": {
    "tech": "BOA_USR_020",
    "source": "CodePilot MCP · GBP KB_19_Checker與BFF的BPM執行責任分工 §2–6；MC_003_Checker_V1_V2_Complete_BPMN_Explorer.html · MODELS.v187",
    "kind": "既有版本靜態研究",
    "note": "此箭頭描述 BFF 編排。通知之後不能直接推定 Activiti User BPM 已到 End。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "標記 v187 模型上安排此服務的位置。外部業務結果須再查該交易的配置及執行證據。"
    }
  },
  "queueStateLifecycle": {
    "tech": "HBC_TXN_AUTH_QUEUE_AUTHRZ_DTL.ACTION_VAL",
    "source": "KB26 §5；KB31 §3；KB28 §1；GBP Authorization Matrix v12（概念教材）",
    "kind": "既有研究與教學概念",
    "note": "只描述已查常見狀態與正常教學轉移，不是完整狀態機；Parked 為擱置，轉入／轉出條件須另核。",
    "inp": "",
    "out": "",
    "extra": "",
    "examples": [
      {
        "title": "工作狀態",
        "columns": [
          "值",
          "名稱",
          "含義"
        ],
        "rows": [
          [
            "3",
            "Pending",
            "等待處理"
          ],
          [
            "7",
            "Claimed",
            "已認領，尚未核決"
          ],
          [
            "1",
            "Approved",
            "核准"
          ],
          [
            "2",
            "Rejected",
            "拒絕"
          ],
          [
            "6",
            "Send Back",
            "退回"
          ],
          [
            "9",
            "Parked",
            "擱置"
          ]
        ],
        "note": "例：Claim 3→7；Unclaim 7→3；所選正常核決 7→1／2／6。非完整轉移規則。"
      },
      {
        "title": "同樣的數字，不同資料語境",
        "columns": [
          "欄位／參數",
          "值 1"
        ],
        "rows": [
          [
            "Queue ACTION_VAL",
            "Approved"
          ],
          [
            "EJ STATUS_VAL",
            "Pending Authorization"
          ],
          [
            "Request action",
            "Approve 動作"
          ]
        ],
        "note": "不可用同一數字直接互推交易或流程結果。"
      }
    ]
  },
  "claimBoundary": {
    "tech": "AUTHORIZER_ID / ACTION_VAL / ASSIGNEE_ / CLAIM_TIME_ / END_TIME_",
    "source": "KB36；KB04 附錄 M；2026-11-30 BARGADEV20 既有唯讀查詢；GBP Authorization Matrix v12（概念教材）",
    "kind": "既有研究與教學概念",
    "note": "2741 的既有查詢支持一般 Queue Claim／Unclaim 可獨立運作。未全面驗證全部競態、權限及部署配置；獨立 Activiti Claim API 仍存在。",
    "inp": "",
    "out": "",
    "extra": "",
    "examples": [
      {
        "title": "TXN-001 教學假設",
        "columns": [
          "時點",
          "業務 Queue",
          "User BPM Task"
        ],
        "rows": [
          [
            "Claim 前",
            "Pending (3)",
            "authorization Open；ASSIGNEE_=NULL"
          ],
          [
            "B Claim 後",
            "Claimed (7)；AUTHORIZER_ID=B",
            "authorization Open；ASSIGNEE_=NULL"
          ],
          [
            "B Unclaim 後",
            "Pending (3)",
            "authorization Open；ASSIGNEE_=NULL"
          ]
        ],
        "note": "例中 B、D 均符合資格；認領後尚未提交決定。"
      },
      {
        "title": "DEV 2741 歷史觀察",
        "columns": [
          "證據",
          "結果"
        ],
        "rows": [
          [
            "Queue Audit",
            "3 次 Claim、2 次 Unclaim"
          ],
          [
            "同筆 Task",
            "ASSIGNEE_、CLAIM_TIME_、END_TIME_ 均 NULL"
          ]
        ],
        "note": "2026-11-30 既有快照；不是本輪 SQL。"
      }
    ]
  }
});
