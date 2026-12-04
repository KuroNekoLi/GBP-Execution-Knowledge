registerData("evidence/gateway-v4", {
  "initLimit": {
    "tech": "BOA_EJ_004",
    "source": "MC_001_V1_V2_Complete_BPMN_Explorer.html · MODELS.v1 / v2；保存 Sequence Flow",
    "kind": "保存的 BPMN 靜態分支",
    "note": "此為原始條件與靜態節點，並非交易 Trace；同名參數在不同 Gateway 分別判斷。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "financial=yes 才執行；inLimit=yes → AUTH001，no → End。"
    }
  },
  "initLimitGate": {
    "tech": "inLimit",
    "source": "MC_001_V1_V2_Complete_BPMN_Explorer.html · MODELS.v1 / v2；保存 Sequence Flow",
    "kind": "保存的 BPMN 靜態分支",
    "note": "此為原始條件與靜態節點，並非交易 Trace；同名參數在不同 Gateway 分別判斷。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "yes 接 AUTH001；no 直接到原始 End。"
    }
  },
  "initLimitEnd": {
    "tech": "BFF End Event",
    "source": "MC_001_V1_V2_Complete_BPMN_Explorer.html · MODELS.v1 / v2；保存 Sequence Flow",
    "kind": "保存的 BPMN 靜態分支",
    "note": "此為原始條件與靜態節點，並非交易 Trace；同名參數在不同 Gateway 分別判斷。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "未進 BPM007；不接新建交易表單。"
    }
  },
  "initNavigate": {
    "tech": "BOA_BPM_008",
    "source": "MC_001_V1_V2_Complete_BPMN_Explorer.html · MODELS.v1 / v2；保存 Sequence Flow",
    "kind": "保存的 BPMN 靜態分支",
    "note": "此為原始條件與靜態節點，並非交易 Trace；同名參數在不同 Gateway 分別判斷。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "menuInitiation=no → BPM008 → BFF End；不直接假定是新建交易。"
    }
  },
  "initNavigateEnd": {
    "tech": "BFF End Event",
    "source": "MC_001_V1_V2_Complete_BPMN_Explorer.html · MODELS.v1 / v2；保存 Sequence Flow",
    "kind": "保存的 BPMN 靜態分支",
    "note": "此為原始條件與靜態節點，並非交易 Trace；同名參數在不同 Gateway 分別判斷。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "BPM008 後結束本次 Service BPM；下一個 Task 依 User BPM。"
    }
  },
  "initAuthGate": {
    "tech": "authorizationRequired",
    "source": "MC_001_V1_V2_Complete_BPMN_Explorer.html · MODELS.v1 / v2；保存 Sequence Flow",
    "kind": "保存的 BPMN 靜態分支",
    "note": "此為原始條件與靜態節點，並非交易 Trace；同名參數在不同 Gateway 分別判斷。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "confirmRequired=no 才判斷：yes → EJ020；no → OP1。"
    }
  },
  "initDirectEnd": {
    "tech": "BFF End Event",
    "source": "MC_001_V1_V2_Complete_BPMN_Explorer.html · MODELS.v1 / v2；保存 Sequence Flow",
    "kind": "保存的 BPMN 靜態分支",
    "note": "此為原始條件與靜態節點，並非交易 Trace；同名參數在不同 Gateway 分別判斷。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "兩次 AUTH003 判斷無例外後的 End；不推定 User BPM 完成。"
    }
  },
  "initQueueEnd": {
    "tech": "BFF End Event",
    "source": "MC_001_V1_V2_Complete_BPMN_Explorer.html · MODELS.v1 / v2；保存 Sequence Flow",
    "kind": "保存的 BPMN 靜態分支",
    "note": "此為原始條件與靜態節點，並非交易 Trace；同名參數在不同 Gateway 分別判斷。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "AUTH002 → BAR_USR_017 → BOA_USR_018 → End；本段未經 BPM008。"
    }
  },
  "initExceptionEJ": {
    "tech": "BOA_EJ_023",
    "source": "MC_001_V1_V2_Complete_BPMN_Explorer.html · MODELS.v1 / v2；保存 Sequence Flow",
    "kind": "保存的 BPMN 靜態分支",
    "note": "此為原始條件與靜態節點，並非交易 Trace；同名參數在不同 Gateway 分別判斷。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "三個 exceptionRaised=yes 出口均匯入 EJ023，再接 AUTH002。"
    }
  },
  "initDirectCheck": {
    "tech": "BOA_AUTH_003",
    "source": "MC_001_V1_V2_Complete_BPMN_Explorer.html · MODELS.v1 / v2；保存 Sequence Flow",
    "kind": "保存的 BPMN 靜態分支",
    "note": "此為原始條件與靜態節點，並非交易 Trace；同名參數在不同 Gateway 分別判斷。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "免核決 OP1 後；no → OP3，yes → EJ023。"
    }
  },
  "initDirectCheck2": {
    "tech": "BOA_AUTH_003_1",
    "source": "MC_001_V1_V2_Complete_BPMN_Explorer.html · MODELS.v1 / v2；保存 Sequence Flow",
    "kind": "保存的 BPMN 靜態分支",
    "note": "此為原始條件與靜態節點，並非交易 Trace；同名參數在不同 Gateway 分別判斷。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "免核決 OP3 後；no → End，yes → EJ023。"
    }
  },
  "initQueueCheck": {
    "tech": "BOA_AUTH_003_02",
    "source": "MC_001_V1_V2_Complete_BPMN_Explorer.html · MODELS.v1 / v2；保存 Sequence Flow",
    "kind": "保存的 BPMN 靜態分支",
    "note": "此為原始條件與靜態節點，並非交易 Trace；同名參數在不同 Gateway 分別判斷。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "需核決 OP1 後；no → AUTH002，yes → EJ023。"
    }
  },
  "initExGate": {
    "tech": "exceptionRaised",
    "source": "MC_001_V1_V2_Complete_BPMN_Explorer.html · MODELS.v1 / v2；保存 Sequence Flow",
    "kind": "保存的 BPMN 靜態分支",
    "note": "此為原始條件與靜態節點，並非交易 Trace；同名參數在不同 Gateway 分別判斷。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "每個 Gateway 分別判斷；yes 到 EJ023；no 依所在位置接續。"
    }
  },
  "initSendBackGate": {
    "tech": "sendBackAction",
    "source": "MC_001_V1_V2_Complete_BPMN_Explorer.html · MODELS.v1 / v2；保存 Sequence Flow",
    "kind": "保存的 BPMN 靜態分支",
    "note": "此為原始條件與靜態節點，並非交易 Trace；同名參數在不同 Gateway 分別判斷。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "yes → OP6；no → OP1 → AUTH003_02。"
    }
  },
  "confirmExceptionEJ": {
    "tech": "BOA_EJ_023",
    "source": "2026-12-03 BARGADEV20 Oracle 唯讀重查：BOA_URIS / BOA_URI_TXN_BPM_PROCESS_MPNG / BOA_ACT_RE_PROCDEF / BOA_ACT_GE_BYTEARRAY；XMLTABLE",
    "kind": "保存的 BPMN 靜態分支",
    "note": "此為原始條件與靜態節點，並非交易 Trace；同名參數在不同 Gateway 分別判斷。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "業務規則或 AUTH003 的例外出口匯入 EJ023。"
    }
  },
  "confirmExceptionEnd": {
    "tech": "BFF End Event",
    "source": "2026-12-03 BARGADEV20 Oracle 唯讀重查：BOA_URIS / BOA_URI_TXN_BPM_PROCESS_MPNG / BOA_ACT_RE_PROCDEF / BOA_ACT_GE_BYTEARRAY；XMLTABLE",
    "kind": "保存的 BPMN 靜態分支",
    "note": "此為原始條件與靜態節點，並非交易 Trace；同名參數在不同 Gateway 分別判斷。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "EJ023 → 獨立 End；不經 BPM008，不直接接 Checker。"
    }
  },
  "confirmExistingException": {
    "tech": "sendBackAction=no && exceptionRaised=yes",
    "source": "2026-12-03 BARGADEV20 Oracle 唯讀重查：BOA_URIS / BOA_URI_TXN_BPM_PROCESS_MPNG / BOA_ACT_RE_PROCDEF / BOA_ACT_GE_BYTEARRAY；XMLTABLE",
    "kind": "保存的 BPMN 靜態分支",
    "note": "此為原始條件與靜態節點，並非交易 Trace；同名參數在不同 Gateway 分別判斷。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "EJ020 後的第三條條件直接到 AUTH002；不執行 OP1。"
    }
  },
  "initDirectOp1": {
    "tech": "opType1 · OP1",
    "source": "MC_001_V1_V2_Complete_BPMN_Explorer.html · MODELS.v1 / v2；保存 Sequence Flow",
    "kind": "BPMN 靜態分支",
    "note": "不代表交易已有對應 OP Mapping 或已執行。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "confirmRequired=no、authorizationRequired=no 時執行 OP1，接 BOA_AUTH_003。"
    }
  },
  "initDirectOp3": {
    "tech": "opType3 · OP3",
    "source": "MC_001_V1_V2_Complete_BPMN_Explorer.html · MODELS.v1 / v2；保存 Sequence Flow",
    "kind": "BPMN 靜態分支",
    "note": "不代表交易已有對應 OP Mapping 或已執行。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "BOA_AUTH_003 無例外才進 OP3，接 BOA_AUTH_003_1。"
    }
  },
  "initQueueOp1": {
    "tech": "boa_opType1 · OP1",
    "source": "MC_001_V1_V2_Complete_BPMN_Explorer.html · MODELS.v1 / v2；保存 Sequence Flow",
    "kind": "BPMN 靜態分支",
    "note": "不代表交易已有對應 OP Mapping 或已執行。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "confirmRequired=no、authorizationRequired=yes、sendBackAction=no；後續 BOA_AUTH_003_02。"
    }
  },
  "initQueueOp6": {
    "tech": "boa_opType6 · OP6",
    "source": "MC_001_V1_V2_Complete_BPMN_Explorer.html · MODELS.v1 / v2；保存 Sequence Flow",
    "kind": "BPMN 靜態分支",
    "note": "不代表交易已有對應 OP Mapping 或已執行。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "sendBackAction=yes → OP6 → AUTH002。需另核對該 URI、交易碼的 Mapping，不由 BPMN 節點推定有配置。"
    }
  },
  "initResolveSendBack": {
    "tech": "BOA_EJ_020",
    "source": "MC_001_V1_V2_Complete_BPMN_Explorer.html · MODELS.v1 / v2；保存 Sequence Flow",
    "kind": "BPMN 靜態分支",
    "note": "不代表交易已有對應 OP Mapping 或已執行。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "authorizationRequired=yes 後解析 sendBackAction；下一個 Gateway 選 OP1 或 OP6。"
    }
  }
});
