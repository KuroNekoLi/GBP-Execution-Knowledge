registerData("evidence/authorize-api", {
  "authApi6039": {
    "tech": "URI_ID=6039 · OP2",
    "source": "2026-12-03 BARGADEV20 BOA_URIS / BOA_URI_TXN_BPM_PROCESS_MPNG / BOA_ACT_RE_PROCDEF 唯讀查詢",
    "kind": "靜態配置／保存 BPMN 模型",
    "note": "替代入口，非依序呼叫。6097 是 BFF URI_ID，與 BAR Initialize Action 6097 無關。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "Checker 呼叫所選 API；BOA_URIS 提供 URI_ID=6039 及入口 OPERATION_ID=2。"
    }
  },
  "authMapping6039": {
    "tech": "BOA_URI_TXN_BPM_PROCESS_MPNG",
    "source": "2026-12-03 BARGADEV20 BOA_URIS / BOA_URI_TXN_BPM_PROCESS_MPNG / BOA_ACT_RE_PROCDEF 唯讀查詢",
    "kind": "靜態配置／保存 BPMN 模型",
    "note": "此處顯示已確認預設 Mapping；個別交易的覆寫配置、Cache 與有效部署仍需驗證。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "依 Channel / Entity / URI_ID / TXN_CODE / Operation 查找配置，預設 TXN_CODE=-1、OP2 對應 BOA_UTLC_SRVC_PRCSS_003。"
    }
  },
  "authBpm6039": {
    "tech": "BOA_UTLC_SRVC_PRCSS_003 · v187",
    "source": "MC_003_Checker_V1_V2_Complete_BPMN_Explorer.html · MODELS.v187；2026-12-03 BARGADEV20 BOA_URIS / BOA_URI_TXN_BPM_PROCESS_MPNG / BOA_ACT_RE_PROCDEF 唯讀查詢",
    "kind": "靜態配置／保存 BPMN 模型",
    "note": "BFF Service BPM End 不等於 Activiti User BPM End；非 runtime trace。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "BOA_UTLC_SRVC_PRCSS_003 v187：展開以實際服務節點與條件呈現選定路徑。"
    }
  },
  "authApi6097": {
    "tech": "URI_ID=6097 · OP2",
    "source": "2026-12-03 BARGADEV20 BOA_URIS / BOA_URI_TXN_BPM_PROCESS_MPNG / BOA_ACT_RE_PROCDEF 唯讀查詢",
    "kind": "靜態配置／保存 BPMN 模型",
    "note": "替代入口，非依序呼叫。6097 是 BFF URI_ID，與 BAR Initialize Action 6097 無關。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "Checker 呼叫所選 API；BOA_URIS 提供 URI_ID=6097 及入口 OPERATION_ID=2。"
    }
  },
  "authMapping6097": {
    "tech": "BOA_URI_TXN_BPM_PROCESS_MPNG",
    "source": "2026-12-03 BARGADEV20 BOA_URIS / BOA_URI_TXN_BPM_PROCESS_MPNG / BOA_ACT_RE_PROCDEF 唯讀查詢",
    "kind": "靜態配置／保存 BPMN 模型",
    "note": "此處顯示已確認預設 Mapping；個別交易的覆寫配置、Cache 與有效部署仍需驗證。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "依 Channel / Entity / URI_ID / TXN_CODE / Operation 查找配置，預設 TXN_CODE=-1、OP2 對應 BOA_UTLC_SRVC_PRCSS_003_v2。"
    }
  },
  "authBpm6097": {
    "tech": "BOA_UTLC_SRVC_PRCSS_003_v2 · v2",
    "source": "MC_003_Checker_V1_V2_Complete_BPMN_Explorer.html · MODELS.v2；2026-12-03 BARGADEV20 BOA_URIS / BOA_URI_TXN_BPM_PROCESS_MPNG / BOA_ACT_RE_PROCDEF 唯讀查詢",
    "kind": "靜態配置／保存 BPMN 模型",
    "note": "BFF Service BPM End 不等於 Activiti User BPM End；非 runtime trace。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "BOA_UTLC_SRVC_PRCSS_003_v2 v2：展開以實際服務節點與條件呈現選定路徑。"
    }
  },
  "authRekeyGate": {
    "tech": "rekeyValidated",
    "source": "MC_003_Checker_V1_V2_Complete_BPMN_Explorer.html · MODELS.v187 / MODELS.v2",
    "kind": "靜態配置／保存 BPMN 模型",
    "note": "靜態 BPMN 節點；不是個案交易結果。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "BOA_REKEY_002 之後的 exclusiveGateway；yes 進 BOA_EJ_019，no 直接到另一 BFF End。"
    }
  },
  "authActionGate": {
    "tech": "authorizerAction",
    "source": "MC_003_Checker_V1_V2_Complete_BPMN_Explorer.html · MODELS.v187 / MODELS.v2",
    "kind": "靜態配置／保存 BPMN 模型",
    "note": "靜態 BPMN 節點；不是個案交易結果。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "BOA_EJ_019 之後的 exclusiveGateway；approve → AUTH010、reject → OP4、sendBack → OP5。"
    }
  },
  "authCompletionGate": {
    "tech": "approvalCompleted",
    "source": "MC_003_Checker_V1_V2_Complete_BPMN_Explorer.html · MODELS.v187 / MODELS.v2",
    "kind": "靜態配置／保存 BPMN 模型",
    "note": "靜態 BPMN 節點；不是個案交易結果。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "AUTH010 回傳後，BFF Gateway 依 yes/no 分流。unknown 僅為教學停止位置。"
    }
  },
  "authExceptionGate": {
    "tech": "exceptionRaised",
    "source": "MC_003_Checker_V1_V2_Complete_BPMN_Explorer.html · MODELS.v187 / MODELS.v2",
    "kind": "靜態配置／保存 BPMN 模型",
    "note": "靜態 BPMN 節點；不是個案交易結果。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "BOA_AUTH_003 之後的 exclusiveGateway；yes → AUTH009 → EJ007，no → BOA_USR_020。"
    }
  },
  "authSendBackGate": {
    "tech": "authorizerAction = sendBack?",
    "source": "MC_003_Checker_V1_V2_Complete_BPMN_Explorer.html · MODELS.v187 / MODELS.v2",
    "kind": "靜態配置／保存 BPMN 模型",
    "note": "靜態 BPMN 節點；不是個案交易結果。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "AUTH008_1 之後的 Gateway；sendBack 進入 Navigate；其他進 BAR_USR_017。"
    }
  },
  "authAfterNavigateGate": {
    "tech": "authorizerAction = approve?",
    "source": "MC_003_Checker_V1_V2_Complete_BPMN_Explorer.html · MODELS.v187 / MODELS.v2",
    "kind": "靜態配置／保存 BPMN 模型",
    "note": "靜態 BPMN 節點；不是個案交易結果。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "Navigate 後的 Gateway；非 approve → BOA_USR_019，approve → BAR_USR_017。"
    }
  },
  "authEnd": {
    "tech": "BFF End Event",
    "source": "MC_003_Checker_V1_V2_Complete_BPMN_Explorer.html · MODELS.v187 / MODELS.v2",
    "kind": "靜態配置／保存 BPMN 模型",
    "note": "靜態 BPMN 節點；不是個案交易結果。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "所選 BPMN 成功主線抵達 BFF End，不能推論 User BPM 已結束。"
    }
  },
  "authRekeyEnd": {
    "tech": "rekeyValidated=no → End",
    "source": "MC_003_Checker_V1_V2_Complete_BPMN_Explorer.html · MODELS.v187 / MODELS.v2",
    "kind": "靜態配置／保存 BPMN 模型",
    "note": "靜態 BPMN 節點；不是個案交易結果。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "Rekey 未通過直接結束本次 BFF Service BPM，沒有進入後續核決分支。"
    }
  },
  "authOpDispatch": {
    "tech": "TransactionExecutionDelegate / BusinessProcessor",
    "source": "KB16 BFF Framework 5.1.7；MODELS.v187 / v2；2026-12-03 BARGADEV20 Oracle 唯讀重查：BOA_URIS / BOA_URI_TXN_BPM_PROCESS_MPNG / BOA_ACT_RE_PROCDEF / BOA_ACT_GE_BYTEARRAY；XMLTABLE",
    "kind": "靜態配置／保存 BPMN 模型",
    "note": "OP3/4/5/10 是分派位置；不能由 OP 編號推定必定進 BAR、必定執行特定 BPM 或 Host commit。6039/6097 各有獨立 Mapping。 重查：6039 OP3/4/5=458/457/67 筆，無 OP10；6097 OP3/4/5 各 3 筆。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "TransactionExecutionDelegate 依當前 URI_ID、TXN_CODE 與 OP 查找 Mapping，BusinessProcessor 優先 BIZ_SERVICE_ID，否則 BPM_PROCESS_ID。"
    },
    "examples": [
      {
        "title": "查詢指定交易的實際分派（唯讀 SQL 模板）",
        "columns": [
          "SQL"
        ],
        "rows": [
          [
            "SELECT TXN_CODE, OPERATION_ID, BPM_PROCESS_ID, BIZ_SERVICE_ID FROM BOA_URI_TXN_BPM_PROCESS_MPNG WHERE URI_ID IN (6039,6097) AND OPERATION_ID IN (3,4,5,10) ORDER BY URI_ID,TXN_CODE,OPERATION_ID"
          ]
        ],
        "note": "模板，未在本次執行。"
      }
    ]
  },
  "authNavigateV2": {
    "tech": "BOA_BPM_008_v2",
    "source": "MC_003_Checker_V1_V2_Complete_BPMN_Explorer.html · MODELS.v2",
    "kind": "靜態配置／保存 BPMN 模型",
    "note": "未重新核對 V2 REST Binding、BAR Action 或 Task runtime；不能直接引用 V1 Navigate 結果。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "6097 的 Send Back 使用 BOA_BPM_008_v2，與 6039 的 BOA_BPM_008 不同。"
    }
  },
  "authV2Prepare": {
    "tech": "BOA_EJ_006",
    "source": "MC_003_Checker_V1_V2_Complete_BPMN_Explorer.html · MODELS.v2",
    "kind": "靜態配置／保存 BPMN 模型",
    "note": "V2 BPMN 靜態節點／delegate 已確認。相關 V1 研究可供比較，但 V2 下游 Binding 與副作用未逐項重新驗證。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "從輸入準備交易明細模型。"
    }
  },
  "authV2Fetch": {
    "tech": "BOA_EJ_001",
    "source": "MC_003_Checker_V1_V2_Complete_BPMN_Explorer.html · MODELS.v2",
    "kind": "靜態配置／保存 BPMN 模型",
    "note": "V2 BPMN 靜態節點／delegate 已確認。相關 V1 研究可供比較，但 V2 下游 Binding 與副作用未逐項重新驗證。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "從 EJ 取得交易資料；共用服務 ID。"
    }
  },
  "authV2Rekey": {
    "tech": "BOA_REKEY_002",
    "source": "MC_003_Checker_V1_V2_Complete_BPMN_Explorer.html · MODELS.v2",
    "kind": "靜態配置／保存 BPMN 模型",
    "note": "V2 BPMN 靜態節點／delegate 已確認。相關 V1 研究可供比較，但 V2 下游 Binding 與副作用未逐項重新驗證。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "驗證 Rekey 後交給 rekeyValidated Gateway。"
    }
  },
  "authV2Resolver": {
    "tech": "BOA_EJ_019",
    "source": "MC_003_Checker_V1_V2_Complete_BPMN_Explorer.html · MODELS.v2",
    "kind": "靜態配置／保存 BPMN 模型",
    "note": "V2 BPMN 靜態節點／delegate 已確認。相關 V1 研究可供比較，但 V2 下游 Binding 與副作用未逐項重新驗證。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "解析 authorizerAction，後續由 Gateway 分流。"
    }
  },
  "authV2Check": {
    "tech": "BOA_AUTH_010",
    "source": "MC_003_Checker_V1_V2_Complete_BPMN_Explorer.html · MODELS.v2",
    "kind": "靜態配置／保存 BPMN 模型",
    "note": "V2 BPMN 靜態節點／delegate 已確認。相關 V1 研究可供比較，但 V2 下游 Binding 與副作用未逐項重新驗證。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "呼叫核決預判服務，再依 approvalCompleted 分流。"
    }
  },
  "authV2Op3": {
    "tech": "OP3 · transactionExecutionDelegate",
    "source": "MC_003_Checker_V1_V2_Complete_BPMN_Explorer.html · MODELS.v2",
    "kind": "靜態配置／保存 BPMN 模型",
    "note": "V2 BPMN 靜態節點／delegate 已確認。相關 V1 研究可供比較，但 V2 下游 Binding 與副作用未逐項重新驗證。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "依 6097 / TXN_CODE / OP3 Mapping 動態分派。"
    }
  },
  "authV2Op4": {
    "tech": "OP4 · transactionExecutionDelegate",
    "source": "MC_003_Checker_V1_V2_Complete_BPMN_Explorer.html · MODELS.v2",
    "kind": "靜態配置／保存 BPMN 模型",
    "note": "V2 BPMN 靜態節點／delegate 已確認。相關 V1 研究可供比較，但 V2 下游 Binding 與副作用未逐項重新驗證。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "依 6097 / TXN_CODE / OP4 Mapping 動態分派。"
    }
  },
  "authV2Op5": {
    "tech": "OP5 · transactionExecutionDelegate",
    "source": "MC_003_Checker_V1_V2_Complete_BPMN_Explorer.html · MODELS.v2",
    "kind": "靜態配置／保存 BPMN 模型",
    "note": "V2 BPMN 靜態節點／delegate 已確認。相關 V1 研究可供比較，但 V2 下游 Binding 與副作用未逐項重新驗證。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "依 6097 / TXN_CODE / OP5 Mapping 動態分派。"
    }
  },
  "authV2Auth1": {
    "tech": "BOA_AUTH_008_1",
    "source": "MC_003_Checker_V1_V2_Complete_BPMN_Explorer.html · MODELS.v2",
    "kind": "靜態配置／保存 BPMN 模型",
    "note": "V2 BPMN 靜態節點／delegate 已確認。相關 V1 研究可供比較，但 V2 下游 Binding 與副作用未逐項重新驗證。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "執行共用 AUTH008；節點 _1 與 _2 呼叫同一 Service ID。"
    }
  },
  "authV2Auth2": {
    "tech": "BOA_AUTH_008_2",
    "source": "MC_003_Checker_V1_V2_Complete_BPMN_Explorer.html · MODELS.v2",
    "kind": "靜態配置／保存 BPMN 模型",
    "note": "V2 BPMN 靜態節點／delegate 已確認。相關 V1 研究可供比較，但 V2 下游 Binding 與副作用未逐項重新驗證。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "OP3 直接接 AUTH008_2；無 OP10、無 BPM009。"
    }
  },
  "authV2Exception": {
    "tech": "BOA_AUTH_003",
    "source": "MC_003_Checker_V1_V2_Complete_BPMN_Explorer.html · MODELS.v2",
    "kind": "靜態配置／保存 BPMN 模型",
    "note": "V2 BPMN 靜態節點／delegate 已確認。相關 V1 研究可供比較，但 V2 下游 Binding 與副作用未逐項重新驗證。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "取得核准交易的業務例外結果。"
    }
  },
  "authV2ExceptionAuth": {
    "tech": "BOA_AUTH_009",
    "source": "MC_003_Checker_V1_V2_Complete_BPMN_Explorer.html · MODELS.v2",
    "kind": "靜態配置／保存 BPMN 模型",
    "note": "V2 BPMN 靜態節點／delegate 已確認。相關 V1 研究可供比較，但 V2 下游 Binding 與副作用未逐項重新驗證。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "exceptionRaised=yes 分支。"
    }
  },
  "authV2ExceptionEJ": {
    "tech": "BOA_EJ_007",
    "source": "MC_003_Checker_V1_V2_Complete_BPMN_Explorer.html · MODELS.v2",
    "kind": "靜態配置／保存 BPMN 模型",
    "note": "V2 BPMN 靜態節點／delegate 已確認。相關 V1 研究可供比較，但 V2 下游 Binding 與副作用未逐項重新驗證。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "AUTH009 之後更新 EJ 的 BPMN 位置。"
    }
  },
  "authV2NotifyApprovers": {
    "tech": "BAR_USR_017",
    "source": "MC_003_Checker_V1_V2_Complete_BPMN_Explorer.html · MODELS.v2",
    "kind": "靜態配置／保存 BPMN 模型",
    "note": "V2 BPMN 靜態節點／delegate 已確認。相關 V1 研究可供比較，但 V2 下游 Binding 與副作用未逐項重新驗證。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "非 Send Back 或導航後 approve 分支的通知清單。"
    }
  },
  "authV2NotifyCommon": {
    "tech": "BOA_USR_019",
    "source": "MC_003_Checker_V1_V2_Complete_BPMN_Explorer.html · MODELS.v2",
    "kind": "靜態配置／保存 BPMN 模型",
    "note": "V2 BPMN 靜態節點／delegate 已確認。相關 V1 研究可供比較，但 V2 下游 Binding 與副作用未逐項重新驗證。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "正常通知出口；存在 error boundary 直接到 BFF End。"
    }
  },
  "authV2NotifyMaker": {
    "tech": "BOA_USR_020",
    "source": "MC_003_Checker_V1_V2_Complete_BPMN_Explorer.html · MODELS.v2",
    "kind": "靜態配置／保存 BPMN 模型",
    "note": "V2 BPMN 靜態節點／delegate 已確認。相關 V1 研究可供比較，但 V2 下游 Binding 與副作用未逐項重新驗證。",
    "inp": "",
    "out": "",
    "extra": "",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "exceptionRaised=no 正常通知出口；存在 error boundary 直接到 BFF End。"
    }
  }
});
