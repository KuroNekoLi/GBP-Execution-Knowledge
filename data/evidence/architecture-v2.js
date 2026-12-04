registerData("evidence/architecture-v2", {
  "v2Architecture": {
    "tech": "BFF × BAR × Admin × Activiti",
    "source": "KB15、KB16、KB26、KB28、KB33、KB34；2026-12-03 Admin/BAR JAR 查證",
    "kind": "既有靜態研究／2026-12-03 配置查證",
    "note": "這是責任與呼叫關係，不是固定執行順序。Approve/Reject 不等於 User BPM End。Admin 遠端路徑非必經。",
    "inp": "",
    "out": "",
    "extra": "",
    "system": "shared"
  },
  "v2BffRouting": {
    "tech": "BOA_URIS / BOA_URI_TXN_BPM_PROCESS_MPNG",
    "source": "KB16；2026-12-03 BARGADEV20 Oracle 唯讀查詢",
    "kind": "既有靜態研究／2026-12-03 配置查證",
    "note": "入口 OP2 不等於後續 OP1/3/6；BFF URI_ID 與 BAR ACTION_ID 不同命名空間。",
    "inp": "",
    "out": "",
    "extra": "",
    "system": "bff",
    "examples": [
      {
        "title": "同號 6097",
        "columns": [
          "系統",
          "ID",
          "API",
          "目標"
        ],
        "rows": [
          [
            "BFF",
            "URI 6097",
            "/transaction/v2/authorize",
            "BOA_UTLC_SRVC_PRCSS_003_v2"
          ],
          [
            "BAR",
            "Action 6097",
            "/bpm/process/initialize",
            "process_bar_016"
          ]
        ],
        "note": ""
      }
    ]
  },
  "v2BarRouting": {
    "tech": "HBC_TXN_ACTION_CONFIG / HBC_TXN_ACTION_BIZ_PROS_CONFIG",
    "source": "KB15、KB25；2026-12-03 BARGADEV20 Oracle 唯讀查詢",
    "kind": "既有靜態研究／2026-12-03 配置查證",
    "note": "下列配置為 DEV 快照，並非逐筆 runtime trace；Process ID 大小寫保留。",
    "inp": "",
    "out": "",
    "extra": "",
    "system": "bar",
    "examples": [
      {
        "title": "6038 的已確認跨層服務",
        "columns": [
          "BFF Service",
          "BAR REST",
          "Action",
          "Process"
        ],
        "rows": [
          [
            "BOA_EJ_001",
            "/ej/detail/view",
            "6115",
            "EJ7000"
          ],
          [
            "BOA_AUTH_001",
            "/authorization/required",
            "6126",
            "process_bar_023"
          ],
          [
            "BOA_AUTH_002",
            "/authorization/insertIntoAuthQueue",
            "6122",
            "process_BAR_011"
          ],
          [
            "BOA_BPM_008",
            "/bpm/process/navigate",
            "6099",
            "process_bar_018"
          ]
        ],
        "note": ""
      }
    ]
  },
  "v2Stack": {
    "tech": "ExecutionServiceStackBuilder / CommonStackFlowsExecutor",
    "source": "KB15 §7、KB25 BAR FlowPull/Common Stack 4",
    "kind": "既有靜態研究／2026-12-03 配置查證",
    "note": "type=4 與 BFF OP4 Reject 無關；FlowPull 不證明 Business Process 直接巢狀呼叫。Stack 3 有獨立流程及 skipBpm。",
    "inp": "",
    "out": "",
    "extra": "",
    "system": "bar"
  },
  "v2Dispatch": {
    "tech": "TransactionExecutionDelegate / BusinessProcessor.java:40–121",
    "source": "KB16 BFF 5.1.7；Confirm v186；2026-12-03 BARGADEV20 URI 6038 Mapping 統計",
    "kind": "既有靜態研究／2026-12-03 配置查證",
    "note": "配置支持可執行路徑，非每筆實際 runtime trace。OP8 本次無 BPM-only Mapping。",
    "inp": "",
    "out": "",
    "extra": "",
    "system": "bff",
    "examples": [
      {
        "title": "6038 Mapping 統計",
        "columns": [
          "OP",
          "僅 BPM",
          "有 BIZ_SERVICE_ID",
          "不同 BPM-only ID"
        ],
        "rows": [
          [
            "1",
            "149",
            "308",
            "143"
          ],
          [
            "3",
            "62",
            "395",
            "60"
          ],
          [
            "6",
            "6",
            "64",
            "5"
          ],
          [
            "8",
            "0",
            "2",
            "0"
          ]
        ],
        "note": "217 筆非 OP2 BPM-only Mapping；不是 217 個不同 BPM。"
      }
    ]
  },
  "v2TradeCase": {
    "tech": "TXN_CODE 533031 / bpm_trade_twct_4001 / bpm_trade_twct_4002",
    "source": "2026-12-03 BARGADEV20 Oracle 唯讀查詢；KB16",
    "kind": "既有靜態研究／2026-12-03 配置查證",
    "note": "僅 Mapping 和分派機制已驗；未解析這兩個專屬 BPM 的內部流程或個案 runtime。",
    "inp": "",
    "out": "",
    "extra": "",
    "system": "bff",
    "examples": [
      {
        "title": "交易 Mapping",
        "columns": [
          "OP",
          "BPM_PROCESS_ID",
          "BIZ_SERVICE_ID"
        ],
        "rows": [
          [
            "1",
            "bpm_trade_twct_4001",
            "—"
          ],
          [
            "3",
            "bpm_trade_twct_4002",
            "—"
          ],
          [
            "6",
            "—",
            "springsInvoker.lc-102-ej.json"
          ]
        ],
        "note": ""
      }
    ]
  },
  "v2Admin": {
    "tech": "admin-12.2.2-rest-api.jar / BancsRestWebservicesServer",
    "source": "KB33、KB34；2026-12-03 本機 Admin JAR manifest、內嵌依賴及 Controller 反編譯",
    "kind": "既有靜態研究／2026-12-03 配置查證",
    "note": "直接政策保存成功路徑與上游管理端 Maker–Checker 分開；commit 不等於所有 BAR 節點立即讀到新政策。",
    "inp": "",
    "out": "",
    "extra": "",
    "system": "admin",
    "examples": [
      {
        "title": "已核對 POST API（不含 context path）",
        "columns": [
          "API",
          "責任"
        ],
        "rows": [
          [
            "/ui/parameters/getinitialauthorizers",
            "初始核決規則"
          ],
          [
            "/api/useradministration/getnextauthorizer",
            "後續核決計算"
          ],
          [
            "/api/useradministration/getusersfromcheckerlevellist",
            "查詢 Checker"
          ],
          [
            "/api/useradministration/getmakerlimitforuserlevel",
            "Maker 限額"
          ],
          [
            "/api/useradministration/getcheckerlimitforuserlevel",
            "Checker 限額"
          ],
          [
            "/ui/customeradministration/saveauthmatix",
            "保存 Matrix"
          ],
          [
            "/ui/customeradministration/edittxnauthorizationmatrix",
            "修改 Matrix"
          ]
        ],
        "note": ""
      }
    ]
  },
  "v2Engine": {
    "tech": "channels-framework-transaction-12.2.2.jar / TransactionAuthorizationServices",
    "source": "KB26 §4、KB28、KB34；2026-12-03 比較兩個 JAR 的 class SHA-256",
    "kind": "既有靜態研究／2026-12-03 配置查證",
    "note": "449224d60c44e62b8772637c7f283ca58cbf040615f20aa7d8ef2ffb0af35210。class 相同不代表資料來源或有效設定相同；現行 DEV 遠端/本地分支未實測。",
    "inp": "",
    "out": "",
    "extra": "",
    "system": "shared"
  },
  "v2Activiti": {
    "tech": "BOA_UTLC_USR_PRCSS_001 / WFMSRV0022",
    "source": "KB15、KB19、KB28；User BPM v146 與既有 DEV Task History",
    "kind": "既有靜態研究／2026-12-03 配置查證",
    "note": "Approve/Reject 不保證完成 User BPM；Send Back 經 Navigate 依流程條件回 Maker，不能假定每筆交易使用相同 User BPM。",
    "inp": "",
    "out": "",
    "extra": "",
    "system": "activiti"
  },
  "v2Oracle": {
    "tech": "PRD_TXN_AUTH_MATRIX / PRD_TXN_AUTH_SLAB_DEFN / HBC_TXN_DTL / HBC_TXN_AUTH_QUEUE_DTL / BOA_ACT_HI_TASKINST",
    "source": "KB13、KB26、KB28、KB34；既有 DEV 唯讀證據",
    "kind": "既有靜態研究／2026-12-03 配置查證",
    "note": "不同資料類別的保存不等於共同 transaction commit；不得由 Queue 或 EJ 狀態推定 Task 已完成。",
    "inp": "",
    "out": "",
    "extra": "",
    "system": "oracle"
  },
  "v2EntryAtlas": {
    "tech": "6037 / 6038 / 6039 / 6097 / 100000 / 6079 / 100030",
    "source": "2026-12-03 BARGADEV20 BOA_URIS、BOA_URI_TXN_BPM_PROCESS_MPNG、BOA_ACT_RE_PROCDEF 查證",
    "kind": "既有靜態研究／2026-12-03 配置查證",
    "note": "版本為當日觀測快照；V2 不是 V1 的別名。未將 V2 或 Generate Report 的未確認內部節點拼入 V1。",
    "inp": "",
    "out": "",
    "extra": "",
    "system": "bff",
    "examples": [
      {
        "title": "URI Mapping 與部署版本",
        "columns": [
          "URI",
          "路徑",
          "BPM",
          "版本"
        ],
        "rows": [
          [
            "6037",
            "/transaction/initialize",
            "BOA_UTLC_SRVC_PRCSS_001",
            "148"
          ],
          [
            "100000",
            "/transaction/v2/initialize",
            "BOA_UTLC_SRVC_PRCSS_001_V2",
            "136"
          ],
          [
            "6038",
            "/transaction/confirm",
            "BOA_UTLC_SRVC_PRCSS_002",
            "186"
          ],
          [
            "100030",
            "/orch_api/transaction/save-confirm",
            "SaveAndConfirmProcess → BOA_UTLC_SRVC_PRCSS_002",
            "108 · OP2 → 186 · OP10"
          ],
          [
            "6039",
            "/transaction/authorize",
            "BOA_UTLC_SRVC_PRCSS_003",
            "187"
          ],
          [
            "6097",
            "/transaction/v2/authorize",
            "BOA_UTLC_SRVC_PRCSS_003_v2",
            "2"
          ],
          [
            "6079",
            "/transaction/generateReport",
            "BOA_UTLC_SRVC_PRCSS_004",
            "91"
          ]
        ],
        "note": ""
      }
    ]
  },
  "v2Initialize": {
    "tech": "100000 / BOA_UTLC_SRVC_PRCSS_001_V2",
    "source": "MC_001_V1_V2_Complete_BPMN_Explorer.html · MODELS.v2 · 原始 XML 42656 bytes · 保存的 SHA-256 980daa4a2c90ce206975675f7ac7b24b8b1a0c4a04ecc231cff598e0b3174bb4",
    "kind": "既有 BPMN 解析模型重新讀取／靜態配置",
    "note": "從保存的模型直接擷取；不是本次重新匯出 Oracle XML 或執行個案。所有 Flow 依原始方向與條件列出；名稱與 delegate 不代表已驗後端 Binding。BFF End 不等於 User BPM End。",
    "inp": "",
    "out": "",
    "extra": "",
    "system": "bff",
    "examples": [
      {
        "title": "相對 V1 的結構差異",
        "columns": [
          "變動",
          "節點／服務",
          "說明"
        ],
        "rows": [
          [
            "新增",
            "BOA_SENBACK_INIT / sendIntiated",
            "辨識退回初始化條件"
          ],
          [
            "新增",
            "opType7 → OP1",
            "實際 delegate OP=1，不是 OP7"
          ],
          [
            "替換",
            "BOA_EJ_021 → BOA_EJ_021_v2",
            "確認畫面需求 resolver"
          ]
        ],
        "note": ""
      },
      {
        "title": "完整 BPMN 節點 · 37",
        "columns": [
          "Activity ID",
          "類型／標題",
          "Delegate expression"
        ],
        "rows": [
          [
            "startEvent1",
            "startEvent · Start",
            "—"
          ],
          [
            "BOA_EJ_004",
            "serviceTask · BOA_EJ_004",
            "${springsInvoker.execute(execution,\"BOA_EJ_004\")}"
          ],
          [
            "sid-549CC912-0C9E-47DA-8305-FEE85A7CEBD4",
            "exclusiveGateway · inLimit",
            "—"
          ],
          [
            "BOA_BPM_007",
            "serviceTask · BOA_BPM_007",
            "${springsInvoker.execute(execution,\"BOA_BPM_007\")}"
          ],
          [
            "BOA_EJ_002",
            "serviceTask · BOA_EJ_002",
            "${springsInvoker.execute(execution,\"BOA_EJ_002\")}"
          ],
          [
            "sid-9C962249-E1ED-435E-BCB0-42985FE20A0A",
            "exclusiveGateway · financial",
            "—"
          ],
          [
            "BOA_BPM_008",
            "serviceTask · BOA_BPM_008",
            "${springsInvoker.execute(execution,\"BOA_BPM_008\")}"
          ],
          [
            "BOA_EJ_006",
            "serviceTask · BOA_EJ_006",
            "${springsInvoker.execute(execution,\"BOA_EJ_006\")}"
          ],
          [
            "BOA_AUTH_001",
            "serviceTask · BOA_AUTH_001",
            "${springsInvoker.execute(execution,\"BOA_AUTH_001\")}"
          ],
          [
            "BOA_EJ_003",
            "serviceTask · BOA_EJ_003",
            "${springsInvoker.execute(execution,\"BOA_EJ_003\")}"
          ],
          [
            "sid-238C4A3E-C2E2-4602-9618-2274C6D9A4BF",
            "endEvent · End",
            "—"
          ],
          [
            "sid-542A5330-6FF0-47E7-B0E4-73801F07B12D",
            "serviceTask · BOA_EJ_021_v2",
            "${springsInvoker.execute(execution,\"BOA_EJ_021_v2\")}"
          ],
          [
            "sid-F471FFC9-354D-4495-925B-996224BA1514",
            "exclusiveGateway · confirmRequired",
            "—"
          ],
          [
            "sid-451244BA-78CD-4156-B903-70CFDD00517C",
            "exclusiveGateway · authorizationRequired",
            "—"
          ],
          [
            "BOA_EJ_020",
            "serviceTask · BOA_EJ_020",
            "${springsInvoker.execute(execution,\"BOA_EJ_020\")}"
          ],
          [
            "sid-F9C7ECB7-69F3-4F04-8CF2-B308037B93CE",
            "exclusiveGateway · sendBackAction",
            "—"
          ],
          [
            "boa_opType1",
            "serviceTask · boa_opType1 · OP1",
            "${transactionExecutionDelegate.execute(execution,1)}"
          ],
          [
            "BOA_AUTH_002",
            "serviceTask · BOA_AUTH_002",
            "${springsInvoker.execute(execution,\"BOA_AUTH_002\")}"
          ],
          [
            "boa_opType6",
            "serviceTask · boa_opType6 · OP6",
            "${transactionExecutionDelegate.execute(execution,6)}"
          ],
          [
            "opType1",
            "serviceTask · opType1 · OP1",
            "${transactionExecutionDelegate.execute(execution,1)}"
          ],
          [
            "opType3",
            "serviceTask · opType3 · OP3",
            "${transactionExecutionDelegate.execute(execution,3)}"
          ],
          [
            "BOA_AUTH_003_1",
            "serviceTask · BOA_AUTH_003_1",
            "${springsInvoker.execute(execution,\"BOA_AUTH_003\")}"
          ],
          [
            "sid-3C506BEE-89BA-491B-BD2D-DD382C7F9A5A",
            "exclusiveGateway · exceptionRaised",
            "—"
          ],
          [
            "BAR_USR_017",
            "serviceTask · BAR_USR_017",
            "${springsInvoker.execute(execution,\"BAR_USR_017\")}"
          ],
          [
            "BOA_USR_018",
            "serviceTask · BOA_USR_018",
            "${springsInvoker.execute(execution,\"BOA_USR_018\")}"
          ],
          [
            "sid-C4FB6CFD-7960-4FA0-9507-43F79F01DA76",
            "boundaryEvent · Error boundary",
            "—"
          ],
          [
            "BOA_EJ_022",
            "serviceTask · BOA_EJ_022",
            "${springsInvoker.execute(execution,\"BOA_EJ_022\")}"
          ],
          [
            "BOA_AUTH_003",
            "serviceTask · BOA_AUTH_003",
            "${springsInvoker.execute(execution,\"BOA_AUTH_003\")}"
          ],
          [
            "sid-BA121E13-C14D-4FBE-A0EC-92B9FB9CC952",
            "exclusiveGateway · exceptionRaised",
            "—"
          ],
          [
            "BOA_EJ_023",
            "serviceTask · BOA_EJ_023",
            "${springsInvoker.execute(execution,\"BOA_EJ_023\")}"
          ],
          [
            "BOA_AUTH_003_02",
            "serviceTask · BOA_AUTH_003_02",
            "${springsInvoker.execute(execution,\"BOA_AUTH_003\")}"
          ],
          [
            "sid-547C4090-F1AD-4387-AA1F-3FADBF15BF8B",
            "exclusiveGateway · exceptionRaised",
            "—"
          ],
          [
            "sid-5781F142-CBD3-4F48-A23E-82B6C5A9EC44",
            "boundaryEvent · Error boundary",
            "—"
          ],
          [
            "opType7",
            "serviceTask · opType7 · inner OP1",
            "${transactionExecutionDelegate.execute(execution,1)}"
          ],
          [
            "BOA_SENBACK_INIT",
            "serviceTask · BOA_SENBACK_INIT",
            "${springsInvoker.execute(execution,\"BOA_SENBACK_INIT\")}"
          ],
          [
            "sid-103FC3DF-A507-470E-A6FE-DEB196664122",
            "exclusiveGateway · menuInitiation",
            "—"
          ],
          [
            "sid-A6FDCEB6-D1AE-425B-9121-720A15901CE5",
            "exclusiveGateway · sendIntiated",
            "—"
          ]
        ],
        "note": ""
      },
      {
        "title": "完整 Sequence Flow · 46",
        "columns": [
          "From",
          "To",
          "條件"
        ],
        "rows": [
          [
            "BOA_EJ_002",
            "financial [sid-9C962249-E1ED-435E-BCB0-42985FE20A0A]",
            "—"
          ],
          [
            "Start [startEvent1]",
            "BOA_EJ_006",
            "—"
          ],
          [
            "menuInitiation [sid-103FC3DF-A507-470E-A6FE-DEB196664122]",
            "BOA_BPM_008",
            "${menuInitiation.equals(\"no\")}"
          ],
          [
            "BOA_EJ_004",
            "inLimit [sid-549CC912-0C9E-47DA-8305-FEE85A7CEBD4]",
            "—"
          ],
          [
            "inLimit [sid-549CC912-0C9E-47DA-8305-FEE85A7CEBD4]",
            "BOA_AUTH_001",
            "${inLimit.equals(\"yes\")}"
          ],
          [
            "financial [sid-9C962249-E1ED-435E-BCB0-42985FE20A0A]",
            "BOA_EJ_004",
            "${financial.equals(\"yes\")}"
          ],
          [
            "financial [sid-9C962249-E1ED-435E-BCB0-42985FE20A0A]",
            "BOA_AUTH_001",
            "${financial.equals(\"no\")}"
          ],
          [
            "inLimit [sid-549CC912-0C9E-47DA-8305-FEE85A7CEBD4]",
            "End [sid-238C4A3E-C2E2-4602-9618-2274C6D9A4BF]",
            "${inLimit.equals(\"no\")}"
          ],
          [
            "BOA_EJ_003",
            "menuInitiation [sid-103FC3DF-A507-470E-A6FE-DEB196664122]",
            "—"
          ],
          [
            "BOA_AUTH_001",
            "BOA_EJ_003",
            "—"
          ],
          [
            "BOA_EJ_020",
            "sendBackAction [sid-F9C7ECB7-69F3-4F04-8CF2-B308037B93CE]",
            "—"
          ],
          [
            "boa_opType1 · OP1 [boa_opType1]",
            "BOA_AUTH_003_02",
            "—"
          ],
          [
            "opType3 · OP3 [opType3]",
            "BOA_AUTH_003_1",
            "—"
          ],
          [
            "BOA_AUTH_003_1",
            "exceptionRaised [sid-3C506BEE-89BA-491B-BD2D-DD382C7F9A5A]",
            "—"
          ],
          [
            "authorizationRequired [sid-451244BA-78CD-4156-B903-70CFDD00517C]",
            "opType1 · OP1 [opType1]",
            "${authorizationRequired.equals(\"no\")}"
          ],
          [
            "sendBackAction [sid-F9C7ECB7-69F3-4F04-8CF2-B308037B93CE]",
            "boa_opType6 · OP6 [boa_opType6]",
            "${sendBackAction.equals(\"yes\")}"
          ],
          [
            "confirmRequired [sid-F471FFC9-354D-4495-925B-996224BA1514]",
            "End [sid-238C4A3E-C2E2-4602-9618-2274C6D9A4BF]",
            "${confirmRequired.equals(\"yes\")}"
          ],
          [
            "confirmRequired [sid-F471FFC9-354D-4495-925B-996224BA1514]",
            "authorizationRequired [sid-451244BA-78CD-4156-B903-70CFDD00517C]",
            "${confirmRequired.equals(\"no\")}"
          ],
          [
            "authorizationRequired [sid-451244BA-78CD-4156-B903-70CFDD00517C]",
            "BOA_EJ_020",
            "${authorizationRequired.equals(\"yes\")}"
          ],
          [
            "BOA_EJ_006",
            "BOA_EJ_002",
            "—"
          ],
          [
            "BOA_BPM_007",
            "BOA_EJ_021_v2 [sid-542A5330-6FF0-47E7-B0E4-73801F07B12D]",
            "—"
          ],
          [
            "BOA_BPM_008",
            "End [sid-238C4A3E-C2E2-4602-9618-2274C6D9A4BF]",
            "—"
          ],
          [
            "BOA_USR_018",
            "End [sid-238C4A3E-C2E2-4602-9618-2274C6D9A4BF]",
            "—"
          ],
          [
            "BOA_AUTH_002",
            "BAR_USR_017",
            "—"
          ],
          [
            "BAR_USR_017",
            "BOA_USR_018",
            "—"
          ],
          [
            "Error boundary [sid-C4FB6CFD-7960-4FA0-9507-43F79F01DA76]",
            "BOA_EJ_022",
            "—"
          ],
          [
            "BOA_EJ_022",
            "End [sid-238C4A3E-C2E2-4602-9618-2274C6D9A4BF]",
            "—"
          ],
          [
            "opType1 · OP1 [opType1]",
            "BOA_AUTH_003",
            "—"
          ],
          [
            "BOA_AUTH_003",
            "exceptionRaised [sid-BA121E13-C14D-4FBE-A0EC-92B9FB9CC952]",
            "—"
          ],
          [
            "exceptionRaised [sid-BA121E13-C14D-4FBE-A0EC-92B9FB9CC952]",
            "opType3 · OP3 [opType3]",
            "${exceptionRaised.equals(\"no\")}"
          ],
          [
            "exceptionRaised [sid-3C506BEE-89BA-491B-BD2D-DD382C7F9A5A]",
            "End [sid-238C4A3E-C2E2-4602-9618-2274C6D9A4BF]",
            "${exceptionRaised.equals(\"no\")}"
          ],
          [
            "BOA_EJ_023",
            "BOA_AUTH_002",
            "—"
          ],
          [
            "BOA_AUTH_003_02",
            "exceptionRaised [sid-547C4090-F1AD-4387-AA1F-3FADBF15BF8B]",
            "—"
          ],
          [
            "exceptionRaised [sid-547C4090-F1AD-4387-AA1F-3FADBF15BF8B]",
            "BOA_AUTH_002",
            "${exceptionRaised.equals(\"no\")}"
          ],
          [
            "boa_opType6 · OP6 [boa_opType6]",
            "BOA_AUTH_002",
            "—"
          ],
          [
            "exceptionRaised [sid-547C4090-F1AD-4387-AA1F-3FADBF15BF8B]",
            "BOA_EJ_023",
            "${exceptionRaised.equals(\"yes\")}"
          ],
          [
            "exceptionRaised [sid-BA121E13-C14D-4FBE-A0EC-92B9FB9CC952]",
            "BOA_EJ_023",
            "${exceptionRaised.equals(\"yes\")}"
          ],
          [
            "exceptionRaised [sid-3C506BEE-89BA-491B-BD2D-DD382C7F9A5A]",
            "BOA_EJ_023",
            "${exceptionRaised.equals(\"yes\")}"
          ],
          [
            "Error boundary [sid-5781F142-CBD3-4F48-A23E-82B6C5A9EC44]",
            "BOA_EJ_022",
            "—"
          ],
          [
            "opType7 · inner OP1 [opType7]",
            "BOA_BPM_007",
            "—"
          ],
          [
            "BOA_EJ_021_v2 [sid-542A5330-6FF0-47E7-B0E4-73801F07B12D]",
            "confirmRequired [sid-F471FFC9-354D-4495-925B-996224BA1514]",
            "—"
          ],
          [
            "BOA_SENBACK_INIT",
            "sendIntiated [sid-A6FDCEB6-D1AE-425B-9121-720A15901CE5]",
            "—"
          ],
          [
            "sendBackAction [sid-F9C7ECB7-69F3-4F04-8CF2-B308037B93CE]",
            "boa_opType1 · OP1 [boa_opType1]",
            "${sendBackAction.equals(\"no\")}"
          ],
          [
            "sendIntiated [sid-A6FDCEB6-D1AE-425B-9121-720A15901CE5]",
            "opType7 · inner OP1 [opType7]",
            "${sendIntiated.equals(\"no\")}"
          ],
          [
            "sendIntiated [sid-A6FDCEB6-D1AE-425B-9121-720A15901CE5]",
            "BOA_BPM_007",
            "${sendIntiated.equals(\"yes\")}"
          ],
          [
            "menuInitiation [sid-103FC3DF-A507-470E-A6FE-DEB196664122]",
            "BOA_SENBACK_INIT",
            "${menuInitiation.equals(\"yes\")}"
          ]
        ],
        "note": "依保存模型原始邊集合；非單一路徑。"
      }
    ]
  },
  "v2Authorize": {
    "tech": "6097 / BOA_UTLC_SRVC_PRCSS_003_v2",
    "source": "MC_003_Checker_V1_V2_Complete_BPMN_Explorer.html · MODELS.v2 · 原始 XML 31110 bytes · 保存的 SHA-256 bc041a5af6d886b3736ff1d85f7f6189024e16dc03021c14b61c38bc2c05ee75",
    "kind": "既有 BPMN 解析模型重新讀取／靜態配置",
    "note": "從保存的模型直接擷取；不是本次重新匯出 Oracle XML 或執行個案。所有 Flow 依原始方向與條件列出；名稱與 delegate 不代表已驗後端 Binding。BFF End 不等於 User BPM End。",
    "inp": "",
    "out": "",
    "extra": "",
    "system": "bff",
    "examples": [
      {
        "title": "相對 V1 的結構差異",
        "columns": [
          "變動",
          "節點／服務",
          "說明"
        ],
        "rows": [
          [
            "移除（相對 v187）",
            "OP10 / BOA_BPM_009",
            "OP3 → AUTH008_2"
          ],
          [
            "替換",
            "BOA_BPM_008 → BOA_BPM_008_v2",
            "Send Back 導航節點"
          ],
          [
            "保留",
            "AUTH010 / AUTH008 / OP4 / OP5",
            "依 authorizerAction、approvalCompleted、exceptionRaised 分支"
          ]
        ],
        "note": ""
      },
      {
        "title": "完整 BPMN 節點 · 28",
        "columns": [
          "Activity ID",
          "類型／標題",
          "Delegate expression"
        ],
        "rows": [
          [
            "startEvent1",
            "startEvent · startEvent",
            "—"
          ],
          [
            "sid-62583314-8BE1-4D47-8680-D5CFD232B898",
            "exclusiveGateway · exclusiveGateway",
            "—"
          ],
          [
            "boa_opType4",
            "serviceTask · 10. {BOA} Call Reject Microservice API (OPType=4)",
            "${transactionExecutionDelegate.execute(execution,4)}"
          ],
          [
            "boa_opType3",
            "serviceTask · 7. {BOA} Call Approval Microservice API (OPType=3)",
            "${transactionExecutionDelegate.execute(execution,3)}"
          ],
          [
            "BOA_AUTH_003",
            "serviceTask · 9. {BAR} Return Business exception raised by Approval Microservice API if any (BOA_AUTH_003)",
            "${springsInvoker.execute(execution,\"BOA_AUTH_003\")}"
          ],
          [
            "sid-50C2E6BC-6C0D-4871-9EFB-19DA422DBF4E",
            "exclusiveGateway · exclusiveGateway",
            "—"
          ],
          [
            "BOA_AUTH_009",
            "serviceTask · 12. {BAR} Insert Business exceptions into Authorization Queue (BOA_AUTH_009)",
            "${springsInvoker.execute(execution,\"BOA_AUTH_009\")}"
          ],
          [
            "sid-0EAA832E-469D-4B2B-8630-22C049B8D187",
            "exclusiveGateway · exclusiveGateway",
            "—"
          ],
          [
            "sid-818ECFEC-8AEF-4A3C-97DD-5C76F1A0A55E",
            "endEvent · endEvent",
            "—"
          ],
          [
            "BOA_EJ_006",
            "serviceTask · 1. {BOA} Prepare transaction detail model (BOA_EJ_006)",
            "${springsInvoker.execute(execution,\"BOA_EJ_006\")}"
          ],
          [
            "BOA_AUTH_010",
            "serviceTask · 5. {BAR} Approval Completed (BOA_AUTH_010)",
            "${springsInvoker.execute(execution,\"BOA_AUTH_010\")}"
          ],
          [
            "BOA_AUTH_008_2",
            "serviceTask · 8. {BAR} Authorize and get next authorizers (BOA_AUTH_008)",
            "${springsInvoker.execute(execution,\"BOA_AUTH_008\")}"
          ],
          [
            "BOA_AUTH_008_1",
            "serviceTask · 6. {BAR} Authorize and get next authorizers (BOA_AUTH_008)",
            "${springsInvoker.execute(execution,\"BOA_AUTH_008\")}"
          ],
          [
            "BOA_EJ_019",
            "serviceTask · 4. {BOA} Authorizer action resolver (BOA_EJ_019)",
            "${springsInvoker.execute(execution,\"BOA_EJ_019\")}"
          ],
          [
            "BOA_EJ_001",
            "serviceTask · 2. {BAR} Fetch transaction details from EJ (BOA_EJ_001)",
            "${springsInvoker.execute(execution,\"BOA_EJ_001\")}"
          ],
          [
            "sid-25D24D31-D390-499F-9D89-C3C9C6D1EC58",
            "exclusiveGateway · exclusiveGateway",
            "—"
          ],
          [
            "BOA_BPM_008_v2",
            "serviceTask · 14. {BAR} BPM Navigate (BOA_BPM_008_v2)",
            "${springsInvoker.execute(execution,\"BOA_BPM_008_v2\")}"
          ],
          [
            "boa_opType5",
            "serviceTask · 11. {BOA} Call SendBack Microservice API (OPType=5",
            "${transactionExecutionDelegate.execute(execution,5)}"
          ],
          [
            "BOA_EJ_007",
            "serviceTask · 13. {BAR} Update EJ status (BOA_EJ_007)",
            "${springsInvoker.execute(execution,\"BOA_EJ_007\")}"
          ],
          [
            "BOA_USR_020",
            "serviceTask · 15. {BOA-PN} Call notification server to noify maker for approval(BOA_USR_020)",
            "${springsInvoker.execute(execution,\"BOA_USR_020\")}"
          ],
          [
            "BAR_USR_017",
            "serviceTask · 16. {BAR} Get authorizers list To notify(BAR_USR_017)",
            "${springsInvoker.execute(execution,\"BAR_USR_017\")}"
          ],
          [
            "BOA_USR_019",
            "serviceTask · 17. {BOA-PN} Call notification server to noify authorizers and maker(BOA_USR_019)",
            "${springsInvoker.execute(execution,\"BOA_USR_019\")}"
          ],
          [
            "sid-D2E562DC-125F-440C-B7F5-6949D98E8FF0",
            "exclusiveGateway · exclusiveGateway",
            "—"
          ],
          [
            "sid-D1A77287-FA48-4F6D-B42D-1E3BBBE82E70",
            "boundaryEvent · boundaryEvent",
            "—"
          ],
          [
            "sid-D36CB4FE-5DA0-4C47-B43C-5610C3D7BCAD",
            "boundaryEvent · boundaryEvent",
            "—"
          ],
          [
            "BOA_REKEY_002",
            "serviceTask · 3. {BOA} Rekey Validation (BOA_REKEY_002)",
            "${springsInvoker.execute(execution,\"BOA_REKEY_002\")}"
          ],
          [
            "sid-89C34556-EAE7-45D9-9531-AA25C23B6400",
            "exclusiveGateway · exclusiveGateway",
            "—"
          ],
          [
            "sid-4F3976CF-98E1-4EAE-9209-EB07B3EAFB69",
            "endEvent · endEvent",
            "—"
          ]
        ],
        "note": ""
      },
      {
        "title": "完整 Sequence Flow · 33",
        "columns": [
          "From",
          "To",
          "條件"
        ],
        "rows": [
          [
            "startEvent [startEvent1]",
            "1. {BOA} Prepare transaction detail model (BOA_EJ_006) [BOA_EJ_006]",
            "—"
          ],
          [
            "9. {BAR} Return Business exception raised by Approval Microservice API if any (BOA_AUTH_003) [BOA_AUTH_003]",
            "exclusiveGateway [sid-50C2E6BC-6C0D-4871-9EFB-19DA422DBF4E]",
            "—"
          ],
          [
            "12. {BAR} Insert Business exceptions into Authorization Queue (BOA_AUTH_009) [BOA_AUTH_009]",
            "13. {BAR} Update EJ status (BOA_EJ_007) [BOA_EJ_007]",
            "—"
          ],
          [
            "10. {BOA} Call Reject Microservice API (OPType=4) [boa_opType4]",
            "6. {BAR} Authorize and get next authorizers (BOA_AUTH_008) [BOA_AUTH_008_1]",
            "—"
          ],
          [
            "8. {BAR} Authorize and get next authorizers (BOA_AUTH_008) [BOA_AUTH_008_2]",
            "9. {BAR} Return Business exception raised by Approval Microservice API if any (BOA_AUTH_003) [BOA_AUTH_003]",
            "—"
          ],
          [
            "1. {BOA} Prepare transaction detail model (BOA_EJ_006) [BOA_EJ_006]",
            "2. {BAR} Fetch transaction details from EJ (BOA_EJ_001) [BOA_EJ_001]",
            "—"
          ],
          [
            "7. {BOA} Call Approval Microservice API (OPType=3) [boa_opType3]",
            "8. {BAR} Authorize and get next authorizers (BOA_AUTH_008) [BOA_AUTH_008_2]",
            "—"
          ],
          [
            "5. {BAR} Approval Completed (BOA_AUTH_010) [BOA_AUTH_010]",
            "exclusiveGateway [sid-0EAA832E-469D-4B2B-8630-22C049B8D187]",
            "—"
          ],
          [
            "exclusiveGateway [sid-0EAA832E-469D-4B2B-8630-22C049B8D187]",
            "6. {BAR} Authorize and get next authorizers (BOA_AUTH_008) [BOA_AUTH_008_1]",
            "${approvalCompleted.equals(\"no\")}"
          ],
          [
            "exclusiveGateway [sid-62583314-8BE1-4D47-8680-D5CFD232B898]",
            "10. {BOA} Call Reject Microservice API (OPType=4) [boa_opType4]",
            "${authorizerAction.equals(\"reject\")}"
          ],
          [
            "6. {BAR} Authorize and get next authorizers (BOA_AUTH_008) [BOA_AUTH_008_1]",
            "exclusiveGateway [sid-25D24D31-D390-499F-9D89-C3C9C6D1EC58]",
            "—"
          ],
          [
            "exclusiveGateway [sid-62583314-8BE1-4D47-8680-D5CFD232B898]",
            "11. {BOA} Call SendBack Microservice API (OPType=5 [boa_opType5]",
            "${authorizerAction.equals(\"sendBack\")}"
          ],
          [
            "11. {BOA} Call SendBack Microservice API (OPType=5 [boa_opType5]",
            "6. {BAR} Authorize and get next authorizers (BOA_AUTH_008) [BOA_AUTH_008_1]",
            "—"
          ],
          [
            "15. {BOA-PN} Call notification server to noify maker for approval(BOA_USR_020) [BOA_USR_020]",
            "endEvent [sid-818ECFEC-8AEF-4A3C-97DD-5C76F1A0A55E]",
            "—"
          ],
          [
            "17. {BOA-PN} Call notification server to noify authorizers and maker(BOA_USR_019) [BOA_USR_019]",
            "endEvent [sid-818ECFEC-8AEF-4A3C-97DD-5C76F1A0A55E]",
            "—"
          ],
          [
            "exclusiveGateway [sid-25D24D31-D390-499F-9D89-C3C9C6D1EC58]",
            "14. {BAR} BPM Navigate (BOA_BPM_008_v2) [BOA_BPM_008_v2]",
            "${authorizerAction.equals(\"sendBack\")}"
          ],
          [
            "14. {BAR} BPM Navigate (BOA_BPM_008_v2) [BOA_BPM_008_v2]",
            "exclusiveGateway [sid-D2E562DC-125F-440C-B7F5-6949D98E8FF0]",
            "—"
          ],
          [
            "exclusiveGateway [sid-62583314-8BE1-4D47-8680-D5CFD232B898]",
            "5. {BAR} Approval Completed (BOA_AUTH_010) [BOA_AUTH_010]",
            "${authorizerAction.equals(\"approve\")}"
          ],
          [
            "exclusiveGateway [sid-D2E562DC-125F-440C-B7F5-6949D98E8FF0]",
            "17. {BOA-PN} Call notification server to noify authorizers and maker(BOA_USR_019) [BOA_USR_019]",
            "${!authorizerAction.equals(\"approve\")}"
          ],
          [
            "16. {BAR} Get authorizers list To notify(BAR_USR_017) [BAR_USR_017]",
            "17. {BOA-PN} Call notification server to noify authorizers and maker(BOA_USR_019) [BOA_USR_019]",
            "—"
          ],
          [
            "exclusiveGateway [sid-50C2E6BC-6C0D-4871-9EFB-19DA422DBF4E]",
            "12. {BAR} Insert Business exceptions into Authorization Queue (BOA_AUTH_009) [BOA_AUTH_009]",
            "${exceptionRaised.equals(\"yes\")}"
          ],
          [
            "13. {BAR} Update EJ status (BOA_EJ_007) [BOA_EJ_007]",
            "endEvent [sid-818ECFEC-8AEF-4A3C-97DD-5C76F1A0A55E]",
            "—"
          ],
          [
            "exclusiveGateway [sid-50C2E6BC-6C0D-4871-9EFB-19DA422DBF4E]",
            "15. {BOA-PN} Call notification server to noify maker for approval(BOA_USR_020) [BOA_USR_020]",
            "${exceptionRaised.equals(\"no\")}"
          ],
          [
            "exclusiveGateway [sid-D2E562DC-125F-440C-B7F5-6949D98E8FF0]",
            "16. {BAR} Get authorizers list To notify(BAR_USR_017) [BAR_USR_017]",
            "${authorizerAction.equals(\"approve\")}"
          ],
          [
            "boundaryEvent [sid-D1A77287-FA48-4F6D-B42D-1E3BBBE82E70]",
            "endEvent [sid-818ECFEC-8AEF-4A3C-97DD-5C76F1A0A55E]",
            "—"
          ],
          [
            "boundaryEvent [sid-D36CB4FE-5DA0-4C47-B43C-5610C3D7BCAD]",
            "endEvent [sid-818ECFEC-8AEF-4A3C-97DD-5C76F1A0A55E]",
            "—"
          ],
          [
            "2. {BAR} Fetch transaction details from EJ (BOA_EJ_001) [BOA_EJ_001]",
            "3. {BOA} Rekey Validation (BOA_REKEY_002) [BOA_REKEY_002]",
            "—"
          ],
          [
            "3. {BOA} Rekey Validation (BOA_REKEY_002) [BOA_REKEY_002]",
            "exclusiveGateway [sid-89C34556-EAE7-45D9-9531-AA25C23B6400]",
            "—"
          ],
          [
            "4. {BOA} Authorizer action resolver (BOA_EJ_019) [BOA_EJ_019]",
            "exclusiveGateway [sid-62583314-8BE1-4D47-8680-D5CFD232B898]",
            "—"
          ],
          [
            "exclusiveGateway [sid-0EAA832E-469D-4B2B-8630-22C049B8D187]",
            "7. {BOA} Call Approval Microservice API (OPType=3) [boa_opType3]",
            "${approvalCompleted.equals(\"yes\")}"
          ],
          [
            "exclusiveGateway [sid-89C34556-EAE7-45D9-9531-AA25C23B6400]",
            "4. {BOA} Authorizer action resolver (BOA_EJ_019) [BOA_EJ_019]",
            "${rekeyValidated.equals(\"yes\")}"
          ],
          [
            "exclusiveGateway [sid-89C34556-EAE7-45D9-9531-AA25C23B6400]",
            "endEvent [sid-4F3976CF-98E1-4EAE-9209-EB07B3EAFB69]",
            "${rekeyValidated.equals(\"no\")}"
          ],
          [
            "exclusiveGateway [sid-25D24D31-D390-499F-9D89-C3C9C6D1EC58]",
            "16. {BAR} Get authorizers list To notify(BAR_USR_017) [BAR_USR_017]",
            "${!authorizerAction.equals(\"sendBack\")}"
          ]
        ],
        "note": "依保存模型原始邊集合；非單一路徑。"
      }
    ]
  }
});
