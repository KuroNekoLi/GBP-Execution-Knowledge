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
    }
  },
  "checkerQueue": {
    "tech": "Queue Search · My / Pool",
    "source": "GBP_P21_P22_Checker_Queue_View_Claim_Interactive.html · P21–22；GBP_KB_23 §2、§6–6.3",
    "kind": "既有版本靜態研究",
    "note": "清單結果顯示可見工作。提交核決時仍依相應的操作條件判斷。",
    "inp": "",
    "out": "待核決交易清單",
    "extra": "",
    "execution": {
      "layer": "business",
      "effects": [
        "queue-read"
      ],
      "basis": "Checker 從 My／Pool 清單查詢可處理的工作。"
    }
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
    "tech": "BOA_AUTH_007 · Claim",
    "source": "CodePilot MCP · GBP_KB_36_Claim_Task_Ownership_Enforcement.md v3 §§3–8；GBP P21–22 教材",
    "kind": "既有版本靜態研究",
    "note": "Queue Claim 和 Activiti Task Claim 由不同機制處理。認領後仍須提交核決。",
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
    "tech": "POST /transaction/authorize",
    "source": "CodePilot MCP · GBP KB_19_Checker與BFF的BPM執行責任分工 §2–6；MC_003_Checker_V1_V2_Complete_BPMN_Explorer.html · MODELS.v187",
    "kind": "既有版本靜態研究",
    "note": "選取 rekey 通過；最終 Approve 可探索 exceptionRaised=no／yes；未知結果停止展示，不推定實際例外行為。",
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
    "source": "CodePilot MCP · GBP KB_19_Checker與BFF的BPM執行責任分工 §2–6；MC_003_Checker_V1_V2_Complete_BPMN_Explorer.html · MODELS.v187；CodePilot MCP · GBP_KB_20_Approve_Reject後的User_BPM終止機制 §2–5",
    "kind": "既有版本靜態研究",
    "note": "保存的 BPMN 有此節點。歷史 DEV 樣本未證實個別交易配置或執行了 OP10。",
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
  }
});
