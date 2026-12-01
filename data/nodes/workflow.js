registerData("nodes/workflow", {
  "authwf": {
    "title": "執行真正的 Queue Creation",
    "desc": "Process XML 決定執行 AUTHWF2010，Service Binding 將它分派至 Java Tasklet。",
    "children": [
      "binding"
    ],
    "relation": "binding",
    "related": []
  },
  "binding": {
    "title": "從 Service ID 找到執行元件",
    "desc": "透過服務配置與 Framework Adapter 連接實際執行元件。",
    "children": [
      "creationService"
    ],
    "relation": "binding",
    "related": []
  },
  "creationService": {
    "title": "處理服務輸入與輸出",
    "desc": "Service Implementation 處理服務輸入與輸出，並透過 binding 連接後續實作。",
    "children": [
      "adapter"
    ],
    "relation": "binding",
    "related": []
  },
  "adapter": {
    "title": "依服務配置分派",
    "desc": "Framework Adapter 將已配置的服務分派至實際執行元件。",
    "children": [
      "tasklet"
    ],
    "relation": "binding",
    "related": []
  },
  "tasklet": {
    "title": "逐項建立交易核決工作",
    "desc": "這是 Queue Creation 的整體 Java 入口。先視條件處理既有資料，再逐項處理 Exception Details。",
    "children": [
      "cleanup",
      "iterate",
      "return"
    ],
    "relation": "sequence",
    "related": []
  },
  "cleanup": {
    "title": "視條件清除既有 Queue",
    "desc": "已查判斷的是 Request RCM status 是否為 1，而非直接判斷 Oracle EJ status。",
    "children": [],
    "relation": "data",
    "related": []
  },
  "iterate": {
    "title": "逐筆處理核決項目",
    "desc": "依 Exception ID 選擇一般交易核決或其他業務例外處理。",
    "children": [
      "normal",
      "exception"
    ],
    "relation": "branch",
    "related": []
  },
  "normal": {
    "title": "一般交易核決",
    "desc": "這是本教材主線：取得初始規則，整理 Path，建立 Master 與 Detail。",
    "children": [
      "request",
      "ums",
      "group",
      "pathLoop"
    ],
    "relation": "sequence",
    "related": []
  },
  "exception": {
    "title": "其他業務例外核決",
    "desc": "其他 Exception ID 可透過業務例外 Matrix 建立核決資料；部分 Matrix 參照可為 -1。",
    "children": [],
    "relation": "data",
    "related": []
  },
  "return": {
    "title": "回傳服務結果",
    "desc": "正常完成 Queue Creation 服務，交回 BFF。接下來的 Navigate 屬另一個服務。",
    "children": [],
    "relation": "data",
    "related": [
      "navigate"
    ]
  }
});
