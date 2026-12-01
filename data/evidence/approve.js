registerData("evidence/approve", {
  "approveCheckType": {
    "tech": "AuthorizationBizExcptnTypeDecider",
    "source": "KB19 §§2–4；KB26 §6；KB32 §§2–3；v12 P16–19",
    "kind": "既有靜態研究與教學概念",
    "note": "業務例外可略過一般 next-authorizer 運算直接進完成 decider；尚未建模該分支。",
    "inp": "",
    "out": "一般核決 BB_0001（所選）",
    "extra": "",
    "execution": {
      "layer": "bar",
      "effects": [],
      "basis": "依既有版本靜態研究的運算位置；不是逐筆 Runtime Trace。"
    }
  },
  "approveQueueInput": {
    "tech": "fetchQueueTransactionMatrixDetails · Previous Approvers List",
    "source": "KB19 §§2–4；KB26 §6；KB32 §§2–3；v12 P16–19",
    "kind": "既有靜態研究與教學概念",
    "note": "預判取 ACTION_VAL 7、1；符合 checkerLevel 條件時另含同 Level 的 3。輸出投影不含 Queue ID、輪次、狀態或人員 ID；不做自然人去重。舊輪次匹配列可能影響計數，未證實個案故障。",
    "inp": "TXN-001／BB_0001／目前 Checker Level",
    "out": "Path、Stage、Level 運算列；Matrix 參照另組請求",
    "extra": "",
    "examples": [
      {
        "title": "TXN-001 教學資料",
        "columns": [
          "來源",
          "值",
          "用途"
        ],
        "rows": [
          [
            "Queue 501／Detail 701",
            "Stage 1／Level 2／Claimed (7)",
            "符合假設條件的一列"
          ],
          [
            "Previous Approvers List",
            "Path 1／Stage 1／Level 2",
            "預判運算輸入，不是已核准人員名單"
          ]
        ],
        "note": "本次正式 Approved 尚未寫入；實際 DAO 條件及其他列需另核。"
      }
    ],
    "execution": {
      "layer": "bar",
      "effects": [
        "queue-read"
      ],
      "basis": "依既有版本靜態研究的運算位置；不是逐筆 Runtime Trace。"
    }
  },
  "approveStageCalc": {
    "tech": "TransactionAuthorizationServices.getNextAuthorizer · levelCount / stageCount",
    "source": "KB19 §§2–4；KB26 §6；KB32 §§2–3；v12 P16–19",
    "kind": "既有靜態研究與教學概念",
    "note": "實際使用 levelCount == noOfLevelApprovers || stageCount == noOfApprovers，並有 stageLink/substage/repetition 等條件；不是 >=，也不是按自然人去重。此圖是概念運算，不代表所有分支都必然完成。",
    "inp": "規則與 Previous Approvers List",
    "out": "目前階段滿足與否／後續規則需求",
    "extra": "<div class=\"policy-diagram\" role=\"img\" aria-label=\"單 Stage／Level 教學例；此圖不代表所選 no 情境的固定計算結果。\"><div class=\"policy-stage\"><strong>Matrix 1001</strong><span>Path 1 · Stage 1 · Level 2 · 需要 1 人</span></div><span class=\"policy-arrow\" aria-hidden=\"true\">↓</span><div class=\"policy-stage\"><strong>Queue 501／Detail 701</strong><span>Checker B 已 Claim，符合計數條件 1 列</span></div><span class=\"policy-arrow\" aria-hidden=\"true\">↓</span><div class=\"policy-stage\"><strong>比較規則與紀錄</strong><span>1 == 1；假設其他必要條件滿足</span></div><span class=\"policy-arrow\" aria-hidden=\"true\">↓</span><div class=\"policy-stage\"><strong>教學結果</strong><span>stageCompleted = true；Queue 仍 Claimed (7)</span></div></div><p class=\"muted\">單 Stage／Level 教學例；此圖不代表所選 no 情境的固定計算結果。</p>",
    "examples": [
      {
        "title": "計數例（同 Path／Stage／Level）",
        "columns": [
          "匹配列",
          "要求",
          "等值條件"
        ],
        "rows": [
          [
            "0",
            "1",
            "不成立"
          ],
          [
            "1",
            "1",
            "成立（其他條件另驗）"
          ],
          [
            "2",
            "1",
            "不成立"
          ]
        ],
        "note": "單 Level／Stage 假設；2 列並非 2 位不同人，舊輪次風險僅條件式推論。"
      }
    ],
    "execution": {
      "layer": "bar",
      "effects": [],
      "basis": "依既有版本靜態研究的運算位置；不是逐筆 Runtime Trace。"
    }
  },
  "approvePathCalc": {
    "tech": "getNextStageApproversFromMatrix · pathCompleted",
    "source": "KB19 §§2–4；KB26 §6；KB32 §§2–3；v12 P16–19",
    "kind": "既有靜態研究與教學概念",
    "note": "下一 Stage 查詢有條件；不將其畫成所有 no 情境的必經服務。nextApproversList 是規則要求，不是已指派名單或已新建 Queue。",
    "inp": "Stage 運算結果與 Matrix 規則",
    "out": "pathCompleted、completedPathId、nextApproversList 等",
    "extra": "",
    "examples": [
      {
        "title": "Stage 與 Path 的關係",
        "columns": [
          "條件",
          "Path",
          "後續要求"
        ],
        "rows": [
          [
            "目前 Stage 未滿足",
            "尚未完成",
            "仍需目前階段的核決"
          ],
          [
            "Stage 滿足，有下一 Stage",
            "尚未完成",
            "回傳下一階段需求"
          ],
          [
            "Stage 滿足，無下一 Stage（主例）",
            "完成",
            "nextApproversList 清空"
          ]
        ],
        "note": "簡化一般無 StageLink 主例；多 Path、Level、特殊規則另查。"
      }
    ],
    "execution": {
      "layer": "bar",
      "effects": [],
      "basis": "依既有版本靜態研究的運算位置；不是逐筆 Runtime Trace。"
    }
  },
  "approveOverall": {
    "tech": "AuthorizationCheckNextAuthorizers.decide",
    "source": "KB19 §§2–4；KB26 §6；KB32 §§2–3；v12 P16–19",
    "kind": "既有靜態研究與教學概念",
    "note": "一般 BB_0001 分支的邏輯條件，非實際判斷順序。缺回應、Matrix 錯誤或其他異常不保證正常 false；非所有 Pending 或任意 Parked 都阻擋。",
    "inp": "UMS 運算結果、交易相關核決工作",
    "out": "completed / not_completed（正常）",
    "extra": "",
    "examples": [
      {
        "title": "一般核決完成條件",
        "columns": [
          "必要條件",
          "TXN-001 主例"
        ],
        "rows": [
          [
            "Response 及 ApproverResponse 有效",
            "是"
          ],
          [
            "pathCompleted=true",
            "是"
          ],
          [
            "nextApproversList 為空或 null",
            "是"
          ],
          [
            "無相關 ACTION_VAL=9 匹配",
            "是"
          ],
          [
            "正常結果",
            "completed"
          ]
        ],
        "note": "多條件共同成立；no 不指出唯一失敗原因。"
      }
    ],
    "execution": {
      "layer": "bar",
      "effects": [
        "queue-read"
      ],
      "basis": "依既有版本靜態研究的運算位置；不是逐筆 Runtime Trace。"
    }
  },
  "approveBarResponse": {
    "tech": "AuthorizationQueueUpdationTransformer · flow_4.0 Result",
    "source": "KB19 §§2–4；KB26 §6；KB32 §§2–3；v12 P16–19",
    "kind": "既有靜態研究與教學概念",
    "note": "completed → true；其他正常回應 → false。錯誤或缺少回應不可直接當 false。",
    "inp": "整體完成 decider 結果",
    "out": "authCompleted=true/false（正常回應）",
    "extra": "",
    "execution": {
      "layer": "response",
      "effects": [],
      "basis": "依既有版本靜態研究的運算位置；不是逐筆 Runtime Trace。"
    }
  },
  "approveExceptionAuth": {
    "tech": "BOA_AUTH_009",
    "source": "KB19 §2.2；v12 P20 講稿",
    "kind": "既有靜態研究與教學概念",
    "note": "已核對 Activity 順序；未核對交易專屬寫入、例外狀態與副作用。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "依既有版本靜態研究的運算位置；不是逐筆 Runtime Trace。"
    }
  },
  "approveExceptionEJ": {
    "tech": "BOA_EJ_007",
    "source": "KB19 §2.2；v12 P20 講稿",
    "kind": "既有靜態研究與教學概念",
    "note": "服務位置已確認；EJ 實際更新欄位待驗，不假定 EJ Completed 或 User BPM End。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "依既有版本靜態研究的運算位置；不是逐筆 Runtime Trace。"
    }
  },
  "approveUpdateConcept": {
    "tech": "POST /authorization/authorize · Common Stack 3 · updateAuthQueue",
    "source": "KB19 §§2.2、4；KB32 §2；v12 P20–21",
    "kind": "既有靜態研究與教學概念",
    "note": "靜態配置含條件分支；不畫成固定逐步寫入或獨立 commit。預判用 Claimed 模式；實際更新後按 Approved helper 重算。",
    "inp": "",
    "out": "",
    "extra": "<div class=\"policy-diagram\" role=\"img\" aria-label=\"責任圖，不是完整固定執行序列。\"><div class=\"policy-stage\"><strong>共用核決 API</strong><span>AUTH008_1／AUTH008_2 → Stack 3</span></div><span class=\"policy-arrow\" aria-hidden=\"true\">↓</span><div class=\"policy-stage\"><strong>操作檢核與 Queue 更新</strong><span>AuthorizationQueueUpdationService → updateAuthQueue</span></div><span class=\"policy-arrow\" aria-hidden=\"true\">↓</span><div class=\"policy-stage\"><strong>條件式後續</strong><span>核決動作、業務例外、Host completion 等；符合條件才更新 EJ 或執行 BPM 服務</span></div></div><p class=\"muted\">責任圖，不是完整固定執行序列。</p>",
    "examples": [
      {
        "title": "同一 API 與不同前置分支",
        "columns": [
          "BFF Activity",
          "前置",
          "共用服務"
        ],
        "rows": [
          [
            "AUTH008_1",
            "approvalCompleted=no",
            "BOA_AUTH_008"
          ],
          [
            "AUTH008_2",
            "yes：OP3／OP10／Save",
            "BOA_AUTH_008"
          ]
        ],
        "note": "本次核決成功可見 7→1；不能推定全部 Queue／EJ 已完成。"
      }
    ]
  },
  "approveBpmBoundary": {
    "tech": "BOA_BPM_009 · Stack 3 skipBpm · User BPM v146",
    "source": "KB19 §§4、6–7；KB36；v12 P21；既有 2026-11-30 DEV 2144／2725",
    "kind": "既有靜態研究與教學概念",
    "note": "REST skipBpm 是已查靜態機制，若抵達相關節點可跳過查 Task／變數 resolver／claim complete，仍可能更新 EJ；未取得同筆 flag trace 或 Host Commit，不能認定個案根因。",
    "inp": "",
    "out": "",
    "extra": "",
    "examples": [
      {
        "title": "各機制完成狀態（2144／2725 既有 DEV 觀察）",
        "columns": [
          "機制",
          "結果"
        ],
        "rows": [
          [
            "Queue",
            "Approved（1）"
          ],
          [
            "EJ",
            "Completed（6）"
          ],
          [
            "User BPM",
            "authorization 仍 Open"
          ]
        ],
        "note": "歷史資料，不代表全部 Approve；BFF End 是服務編排結束，不是引擎完成證據。"
      },
      {
        "title": "Stack 3 REST skipBpm（若抵達）",
        "columns": [
          "Flow",
          "效果"
        ],
        "rows": [
          [
            "5.0 / 5.0.1",
            "查 Task／BPM 變數 resolver 可跳過"
          ],
          [
            "5.1",
            "claim/complete 可跳過"
          ],
          [
            "5.2",
            "UpdateTransactionDetails 無此 skip"
          ]
        ],
        "note": "是否抵達及有效 flag 需個案執行證據。"
      }
    ]
  }
});
