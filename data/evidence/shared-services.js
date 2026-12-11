registerData("evidence/shared-services", {
  "sharedAuth001": {
    "tech": "BOA_AUTH_001",
    "source": "MC_001 V1/V2 保存模型；Confirm v186 Oracle XML；v2BarRouting 2026-12-03 配置快照",
    "kind": "既有靜態 BPMN／配置研究",
    "note": "共用服務實作參照；非個案 Runtime Trace。每次呼叫的變數、輸入、輸出及返回位置仍依原 BPMN occurrence。",
    "inp": "",
    "out": "",
    "extra": "",
    "system": "bff"
  },
  "sharedAuth001Route": {
    "tech": "/authorization/required · Action 6126",
    "source": "v2BarRouting；KB15、KB25；2026-12-03 Oracle 唯讀配置",
    "kind": "既有靜態 BPMN／配置研究",
    "note": "共用服務實作參照；非個案 Runtime Trace。每次呼叫的變數、輸入、輸出及返回位置仍依原 BPMN occurrence。",
    "inp": "",
    "out": "",
    "extra": "",
    "system": "bar"
  },
  "sharedAuth001Process": {
    "tech": "process_bar_023",
    "source": "v2BarRouting；2026-12-03 Oracle 唯讀配置",
    "kind": "既有靜態 BPMN／配置研究",
    "note": "共用服務實作參照；非個案 Runtime Trace。每次呼叫的變數、輸入、輸出及返回位置仍依原 BPMN occurrence。",
    "inp": "",
    "out": "",
    "extra": "",
    "system": "bar"
  },
  "sharedAuth001Policy": {
    "tech": "CB_AU_001 · UmsService",
    "source": "v2Engine；KB26 §4、KB28、KB34；2026-12-03 JAR class SHA-256 比較",
    "kind": "既有靜態 BPMN／配置研究",
    "note": "共用服務實作參照；非個案 Runtime Trace。每次呼叫的變數、輸入、輸出及返回位置仍依原 BPMN occurrence。",
    "inp": "",
    "out": "",
    "extra": "",
    "system": "shared"
  },
  "sharedAuth002Route": {
    "tech": "POST /authorization/insertIntoAuthQueue · 6122",
    "source": "source-inspection/service_bancsone_ej_auth.xml L245–255；v2BarRouting",
    "kind": "保存的 Service Binding／靜態流程研究",
    "note": "共用定義與個別呼叫的資料、變數及結果分離；不代表 Runtime Trace。",
    "inp": "",
    "out": "",
    "extra": "",
    "system": "bar"
  },
  "sharedAuth002Process": {
    "tech": "process_BAR_011",
    "source": "bar-decompiled-9.8.2.6/process_business_arch_rest.xml L273–282",
    "kind": "保存的 Service Binding／靜態流程研究",
    "note": "共用定義與個別呼叫的資料、變數及結果分離；不代表 Runtime Trace。",
    "inp": "",
    "out": "",
    "extra": "",
    "system": "bar"
  },
  "sharedAuth002": {
    "tech": "BOA_AUTH_002",
    "source": "source-inspection/service_bancsone_ej_auth.xml L245–255；bar-decompiled-9.8.2.6/process_business_arch_rest.xml L273–282",
    "kind": "保存的 Service Binding／靜態流程研究",
    "note": "共用定義與個別呼叫的資料、變數及結果分離；不代表 Runtime Trace。",
    "inp": "",
    "out": "",
    "extra": "",
    "system": "bff"
  },
  "sharedEj001Request": {
    "tech": "FetchTransactionFromEjRqTransformer",
    "source": "source-inspection/service_bancsone_ej_auth.xml L4–14",
    "kind": "保存的 Service Binding／靜態流程研究",
    "note": "共用定義與個別呼叫的資料、變數及結果分離；不代表 Runtime Trace。",
    "inp": "",
    "out": "",
    "extra": "",
    "system": "bff"
  },
  "sharedEj001Route": {
    "tech": "POST /ej/detail/view · 6115 → EJ7000",
    "source": "source-inspection/service_bancsone_ej_auth.xml L4–14；v2BarRouting",
    "kind": "保存的 Service Binding／靜態流程研究",
    "note": "共用定義與個別呼叫的資料、變數及結果分離；不代表 Runtime Trace。",
    "inp": "",
    "out": "",
    "extra": "",
    "system": "bar"
  },
  "sharedEj001Response": {
    "tech": "FetchTransactionFromEjRsTransformer",
    "source": "source-inspection/service_bancsone_ej_auth.xml L12–14",
    "kind": "保存的 Service Binding／靜態流程研究",
    "note": "共用定義與個別呼叫的資料、變數及結果分離；不代表 Runtime Trace。",
    "inp": "",
    "out": "",
    "extra": "",
    "system": "bff"
  },
  "sharedEj001": {
    "tech": "BOA_EJ_001",
    "source": "source-inspection/service_bancsone_ej_auth.xml L4–14；Confirm v186／Authorize v187、v2 BPMN",
    "kind": "保存的 Service Binding／靜態流程研究",
    "note": "共用定義與個別呼叫的資料、變數及結果分離；不代表 Runtime Trace。",
    "inp": "",
    "out": "",
    "extra": "",
    "system": "bff"
  },
  "sharedEj006Java": {
    "tech": "prepareTransactionDetailModel.prepare",
    "source": "source-inspection/service_bancsone_ej_auth.xml L39–43",
    "kind": "保存的 Service Binding／靜態流程研究",
    "note": "共用定義與個別呼叫的資料、變數及結果分離；不代表 Runtime Trace。",
    "inp": "",
    "out": "",
    "extra": "",
    "system": "bff"
  },
  "sharedEj006": {
    "tech": "BOA_EJ_006",
    "source": "source-inspection/service_bancsone_ej_auth.xml L39–43；Initialize／Confirm／Authorize 保存 BPMN",
    "kind": "保存的 Service Binding／靜態流程研究",
    "note": "共用定義與個別呼叫的資料、變數及結果分離；不代表 Runtime Trace。",
    "inp": "",
    "out": "",
    "extra": "",
    "system": "bff"
  },
  "sharedBpm008Route": {
    "tech": "/bpm/process/navigate · 6099 → process_bar_018",
    "source": "bar-decompiled-9.8.2.6/process_business_arch_rest.xml L392–426；v2BarRouting；KB15 §13",
    "kind": "保存的 Service Binding／靜態流程研究",
    "note": "共用定義與個別呼叫的資料、變數及結果分離；不代表 Runtime Trace。",
    "inp": "",
    "out": "",
    "extra": "",
    "system": "bar"
  },
  "sharedBpm008Tasks": {
    "tech": "WFMSRV0023 → FetchTransactionDetails → CB_AU_001 → WFMSRV0027",
    "source": "bar-decompiled-9.8.2.6/process_business_arch_rest.xml L394–405",
    "kind": "保存的 Service Binding／靜態流程研究",
    "note": "共用定義與個別呼叫的資料、變數及結果分離；不代表 Runtime Trace。",
    "inp": "",
    "out": "",
    "extra": "",
    "system": "bar"
  },
  "sharedBpm008Complete": {
    "tech": "WFMSRV0022 → UpdateTransactionDetails",
    "source": "bar-decompiled-9.8.2.6/process_business_arch_rest.xml L406–426",
    "kind": "保存的 Service Binding／靜態流程研究",
    "note": "共用定義與個別呼叫的資料、變數及結果分離；不代表 Runtime Trace。",
    "inp": "",
    "out": "",
    "extra": "",
    "system": "bar"
  },
  "sharedBpm008": {
    "tech": "BOA_BPM_008",
    "source": "bar-decompiled-9.8.2.6/process_business_arch_rest.xml L392–426；KB15、KB19；保存 BPMN",
    "kind": "保存的 Service Binding／靜態流程研究",
    "note": "共用定義與個別呼叫的資料、變數及結果分離；不代表 Runtime Trace。",
    "inp": "",
    "out": "",
    "extra": "",
    "system": "bff"
  },
  "sharedBpm009Route": {
    "tech": "/bpm/process/save · 6101 → process_bar_020",
    "source": "bar-decompiled-9.8.2.6/process_business_arch_rest.xml L453–476；KB15 §20；SaveAndConfirm v108",
    "kind": "保存的 Service Binding／靜態流程研究",
    "note": "共用定義與個別呼叫的資料、變數及結果分離；不代表 Runtime Trace。",
    "inp": "",
    "out": "",
    "extra": "",
    "system": "bar"
  },
  "sharedBpm009Form": {
    "tech": "WFMSRV0023 → BA_BPM_007 → BA_BPM_008 → BA_BPM_009 → BA_BPM_011",
    "source": "bar-decompiled-9.8.2.6/process_business_arch_rest.xml L455–469",
    "kind": "保存的 Service Binding／靜態流程研究",
    "note": "共用定義與個別呼叫的資料、變數及結果分離；不代表 Runtime Trace。",
    "inp": "",
    "out": "",
    "extra": "",
    "system": "bar"
  },
  "sharedBpm009EJ": {
    "tech": "FetchTransactionDetails → UpdateTransactionDetails",
    "source": "bar-decompiled-9.8.2.6/process_business_arch_rest.xml L470–476",
    "kind": "保存的 Service Binding／靜態流程研究",
    "note": "共用定義與個別呼叫的資料、變數及結果分離；不代表 Runtime Trace。",
    "inp": "",
    "out": "",
    "extra": "",
    "system": "bar"
  },
  "sharedBpm009": {
    "tech": "BOA_BPM_009",
    "source": "bar-decompiled-9.8.2.6/process_business_arch_rest.xml L453–476；保存 v108／v187 BPMN",
    "kind": "保存的 Service Binding／靜態流程研究",
    "note": "共用定義與個別呼叫的資料、變數及結果分離；不代表 Runtime Trace。",
    "inp": "",
    "out": "",
    "extra": "",
    "system": "bff"
  }
});
