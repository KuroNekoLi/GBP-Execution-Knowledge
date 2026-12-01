registerData("evidence/routing", {
  "approvePartial": {
    "tech": "approvalCompleted=no",
    "source": "KB19 §2.1–2.2、§4–5；MC_003_Checker_V1_V2_Complete_BPMN_Explorer.html MODELS.v187；v12 P19–P28",
    "kind": "既有 v187 靜態研究",
    "note": "no 是正常未滿足整體核決要求，不等於本次核決失敗。可能有後續 Stage、未滿足的 Stage 或 Parked 等阻擋，不推定特定後續 Queue 已建立。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "標記歷史 BPMN 正常分支的服務位置，不等於個案執行或提交證據。"
    }
  },
  "sendBackRoute": {
    "tech": "authorizerAction=sendBack",
    "source": "KB19 §2.1–2.2、§4–5；MC_003_Checker_V1_V2_Complete_BPMN_Explorer.html MODELS.v187；v12 P19–P28",
    "kind": "既有 v187 靜態研究",
    "note": "歷史 v187 正常路徑；退回後人工操作與本次 BFF 請求分開。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "標記歷史 BPMN 正常分支的服務位置，不等於個案執行或提交證據。"
    }
  },
  "rejectRoute": {
    "tech": "authorizerAction=reject",
    "source": "KB19 §2.1–2.2、§4–5；MC_003_Checker_V1_V2_Complete_BPMN_Explorer.html MODELS.v187；v12 P19–P28",
    "kind": "既有 v187 靜態研究",
    "note": "正常 v187 無 AUTH010 或明示 Navigate。其他間接副作用未全面驗證；BFF End 不等於 User BPM End。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "標記歷史 BPMN 正常分支的服務位置，不等於個案執行或提交證據。"
    }
  },
  "sendBackOp": {
    "tech": "OPType 5",
    "source": "KB19 §2.1–2.2、§4–5；MC_003_Checker_V1_V2_Complete_BPMN_Explorer.html MODELS.v187；v12 P19–P28",
    "kind": "既有 v187 靜態研究",
    "note": "實際 OP5 Mapping／副作用待驗。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "標記歷史 BPMN 正常分支的服務位置，不等於個案執行或提交證據。"
    }
  },
  "rejectOp": {
    "tech": "OPType 4",
    "source": "KB19 §2.1–2.2、§4–5；MC_003_Checker_V1_V2_Complete_BPMN_Explorer.html MODELS.v187；v12 P19–P28",
    "kind": "既有 v187 靜態研究",
    "note": "OP4 依交易專屬配置；先於 AUTH008 的狀態檢核，不能推定後置 gate 已阻擋所有 Host 副作用或已提交交易。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "標記歷史 BPMN 正常分支的服務位置，不等於個案執行或提交證據。"
    }
  },
  "authorizePartial": {
    "tech": "BOA_AUTH_008_1",
    "source": "KB19 §2.1–2.2、§4–5；MC_003_Checker_V1_V2_Complete_BPMN_Explorer.html MODELS.v187；v12 P19–P28",
    "kind": "既有 v187 靜態研究",
    "note": "與 AUTH008_2 同 Service ID；不是 AUTH010 預判；寫入依條件。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "call",
      "effects": [
        "queue-write",
        "ej-write"
      ],
      "basis": "KB19 §4：共用 AUTH008 / Stack 3，通過檢核才更新 Queue；進入相應分支才更新 EJ。",
      "conditional": [
        "queue-write",
        "ej-write"
      ]
    }
  },
  "authorizeSendBack": {
    "tech": "BOA_AUTH_008_1",
    "source": "KB19 §2.1–2.2、§4–5；MC_003_Checker_V1_V2_Complete_BPMN_Explorer.html MODELS.v187；v12 P19–P28",
    "kind": "既有 v187 靜態研究",
    "note": "成功退回明細 ACTION_VAL=6；REST Stack3 條件式 EJ 更新可至 STATUS_VAL=9。這不等於 Task 已完成；正常 v187 另有 BPM008。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "call",
      "effects": [
        "queue-write",
        "ej-write"
      ],
      "basis": "KB19 §4：共用 AUTH008 / Stack 3，通過檢核才更新 Queue；進入相應分支才更新 EJ。",
      "conditional": [
        "queue-write",
        "ej-write"
      ]
    }
  },
  "authorizeReject": {
    "tech": "BOA_AUTH_008_1 · POST /authorization/authorize · Stack 3",
    "source": "KB19 §2.1–2.2、§4–5；MC_003_Checker_V1_V2_Complete_BPMN_Explorer.html MODELS.v187；v12 P19–P28；KB19 §4；KB15 §11.5；v12 P27",
    "kind": "既有 v187 靜態研究",
    "note": "與 AUTH008_2 同 Service ID；成功拒絕明細 ACTION_VAL=2。若抵達相應分支，EJ 可更新至 STATUS_VAL=3；REST skipBpm 可略過 Task 相關操作。非全部交易固定路徑。",
    "inp": "拒絕決定、交易與核決上下文",
    "out": "依條件保存核決及交易結果",
    "extra": "",
    "execution": {
      "layer": "call",
      "effects": [
        "queue-write",
        "ej-write"
      ],
      "basis": "KB19 §4：共用 AUTH008 / Stack 3，通過檢核才更新 Queue；進入相應分支才更新 EJ。",
      "conditional": [
        "queue-write",
        "ej-write"
      ]
    }
  },
  "sendBackNavigate": {
    "tech": "BOA_BPM_008 · POST /bpm/process/navigate · process_bar_018",
    "source": "KB19 §2.1–2.2、§4–5；MC_003_Checker_V1_V2_Complete_BPMN_Explorer.html MODELS.v187；v12 P19–P28；KB19 §5；v12 P23",
    "kind": "既有 v187 靜態研究",
    "note": "v146 目的地由 menuInitiation 決定；其他自訂 BPMN 另核。變數由實際請求決定，卡片選項只是教學選路。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "call",
      "effects": [
        "bpm-advance"
      ],
      "basis": "KB19 §5：成功 Navigate 完成舊 Task 並依 BPMN 接續 Maker。",
      "conditional": [
        "bpm-advance"
      ]
    }
  },
  "notifyNonSendBack": {
    "tech": "BAR_USR_017",
    "source": "KB19 §2.1–2.2、§4–5；MC_003_Checker_V1_V2_Complete_BPMN_Explorer.html MODELS.v187；v12 P19–P28",
    "kind": "既有 v187 靜態研究",
    "note": "不推定該服務具額外未核實副作用。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "標記歷史 BPMN 正常分支的服務位置，不等於個案執行或提交證據。"
    }
  },
  "notifyCommon": {
    "tech": "BOA_USR_019",
    "source": "KB19 §2.1–2.2、§4–5；MC_003_Checker_V1_V2_Complete_BPMN_Explorer.html MODELS.v187；v12 P19–P28",
    "kind": "既有 v187 靜態研究",
    "note": "BFF End 不等於 User BPM End。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "標記歷史 BPMN 正常分支的服務位置，不等於個案執行或提交證據。"
    }
  }
});
