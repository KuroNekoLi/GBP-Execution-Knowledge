registerData("nodes/references", {
  "confirm": {
    "title": "定位 Confirm 中的 AUTH002",
    "desc": "先判斷交易需核決，再處理交易，才建立 Queue；成功分支最後另外導航。",
    "children": [
      "need",
      "ej20",
      "put"
    ],
    "relation": "sequence",
    "related": [
      "bff",
      "navigate",
      "architectureRoles",
      "fourEye",
      "v2EntryAtlas",
      "v2Dispatch"
    ]
  },
  "need": {
    "title": "判斷是否需要核決",
    "desc": "回答「這筆交易需不需要核決？」不等同已建立核決工作。",
    "children": [],
    "relation": "data",
    "related": [
      "v2BarRouting",
      "v2Engine"
    ]
  },
  "ej20": {
    "title": "取得相關交易資訊",
    "desc": "取得 sendBackAction 等相關資訊，供 Confirm 服務編排使用。",
    "children": [],
    "relation": "data",
    "related": []
  },
  "put": {
    "title": "執行交易處理",
    "desc": "進行該分支的交易相關處理；不可由此推定 Queue 已建立或 Host commit。",
    "children": [],
    "relation": "data",
    "related": [
      "v2Dispatch",
      "v2TradeCase"
    ]
  },
  "persist": {
    "title": "將核決工作保存至 Oracle",
    "desc": "Master 識別工作，Detail 保存要求與狀態。兩張表共同描述交易的核決工作。",
    "children": [
      "join"
    ],
    "relation": "data",
    "related": [
      "masterSave",
      "detailSave",
      "masterRow",
      "detailRow",
      "convert",
      "matrix",
      "navigate"
    ]
  },
  "join": {
    "title": "如何把 Master 與 Detail 對上？",
    "desc": "同一交易可以有多筆 Queue，對照時使用 Transaction ID、SubTxn ID、Queue ID 三欄，避免跨輪錯配。",
    "children": [],
    "relation": "data",
    "related": []
  },
  "navigate": {
    "title": "後續導航至等待核決",
    "desc": "AUTH002 建立業務核決工作；BPM008 於正常成功分支推進 User BPM 至 authorization Task。",
    "children": [],
    "relation": "data",
    "related": [
      "evidence",
      "persist",
      "convert",
      "architectureRoles",
      "queueStateLifecycle",
      "v2Activiti",
      "v2Stack"
    ]
  },
  "evidence": {
    "title": "真實 DEV：同一交易三輪核決",
    "desc": "同一 Process Instance 可接續多輪核決，並產生不同 Queue / Detail ID。",
    "children": [],
    "relation": "data",
    "related": []
  }
});
