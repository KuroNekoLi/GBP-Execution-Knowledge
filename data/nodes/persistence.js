registerData("nodes/persistence", {
  "convert": {
    "title": "將核決要求轉換成交易核決工作",
    "desc": "UMS 回傳的是規則，還不是 Oracle 中這筆交易的待核決工作。Tasklet 要按 Path 整理並組成可保存資料。",
    "children": [],
    "relation": "data",
    "related": [
      "group",
      "pathLoop",
      "masterBuild",
      "detailBuild"
    ]
  },
  "group": {
    "title": "依 Path 分組",
    "desc": "同一 Matrix 可回傳不同 Path 的要求。按照 Path 分組，避免不同路徑規則混在一起。",
    "children": [],
    "relation": "data",
    "related": [
      "masterBuild"
    ]
  },
  "pathLoop": {
    "title": "針對每個回傳 Path 建立核決工作",
    "desc": "對 groupApproversByMatrixPathId() 的分組逐一處理。先建立主紀錄、保存主紀錄，再建立對應核決明細。",
    "children": [
      "masterBuild",
      "masterSave",
      "detailBuild"
    ],
    "relation": "sequence",
    "related": []
  },
  "masterBuild": {
    "title": "建立核決工作主紀錄",
    "desc": "針對回傳的 Path 分組組成主紀錄，保存交易識別、Exception ID 與 Matrix / Path / Version 參照。",
    "children": [
      "masterSeq"
    ],
    "relation": "data",
    "related": []
  },
  "masterSeq": {
    "title": "取得新的 Queue ID",
    "desc": "透過 Sequence 取得工作識別碼。教學案例使用 501。",
    "children": [],
    "relation": "data",
    "related": []
  },
  "masterSave": {
    "title": "保存核決工作主紀錄",
    "desc": "保存前一步組成的 Master；之後才執行對應的 Detail 建立。",
    "children": [
      "masterRow"
    ],
    "relation": "data",
    "related": []
  },
  "masterRow": {
    "title": "查看已保存的 Master 欄位",
    "desc": "Master 記錄「是哪筆交易、依哪一套規則、哪個 Path 建立的核決工作」。",
    "children": [],
    "relation": "data",
    "related": [
      "join",
      "detailBuild"
    ]
  },
  "detailBuild": {
    "title": "建立具體核決明細",
    "desc": "根據 Approver 與 stageInfoMap 形成具體的 Stage、Level、所需人數與初始狀態。",
    "children": [
      "stageInfo",
      "detailSave"
    ],
    "relation": "sequence",
    "related": []
  },
  "stageInfo": {
    "title": "取得階段的核決條件",
    "desc": "取得核決階段、Level、人數與相關指派資料。",
    "children": [],
    "relation": "data",
    "related": []
  },
  "detailSave": {
    "title": "保存核決明細",
    "desc": "組成 Detail 並依條件決定初始 Action，再保存明細。",
    "children": [
      "detailSeq",
      "action",
      "detailRow"
    ],
    "relation": "data",
    "related": []
  },
  "detailSeq": {
    "title": "取得新的明細 ID",
    "desc": "明細有自己的識別碼，與 Master 的 Queue ID 不同。",
    "children": [],
    "relation": "data",
    "related": []
  },
  "action": {
    "title": "決定初始核決狀態",
    "desc": "一般未核准、未認領的工作以 Pending 建立；通用保存方法還存在其他初始分支。",
    "children": [],
    "relation": "data",
    "related": []
  },
  "detailRow": {
    "title": "查看 Detail 資料欄位",
    "desc": "Detail 保存具體核決資格及狀態。",
    "children": [],
    "relation": "data",
    "related": [
      "join",
      "action"
    ]
  }
});
