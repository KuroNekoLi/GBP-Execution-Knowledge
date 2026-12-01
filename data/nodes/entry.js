registerData("nodes/entry", {
  "root": {
    "title": "BOA_AUTH_002 如何建立 Authorization Queue？",
    "desc": "Maker 已在 summary 確認交易。系統要將共用的核決政策，轉成這筆交易自己的待核決工作。",
    "children": [
      "bff"
    ],
    "relation": "data",
    "related": [
      "confirm",
      "convert",
      "persist",
      "navigate",
      "evidence"
    ]
  },
  "bff": {
    "title": "BFF 發出建立核決工作的請求",
    "desc": "Confirm 需協調交易處理、核決工作與流程導航。AUTH002 是 BFF 的 Service ID，不是 Java Method。",
    "children": [
      "rest"
    ],
    "relation": "call",
    "related": [
      "confirm"
    ]
  },
  "rest": {
    "title": "呼叫 BAR REST API",
    "desc": "BFF 將建立核決工作的需求交給 BAR。",
    "children": [
      "process"
    ],
    "relation": "dispatch",
    "related": []
  },
  "process": {
    "title": "BAR 取得交易資料並準備參數",
    "desc": "這一層是真正的 BAR Business Process XML。它編排三個主要操作：先讀資料、再整理輸入，最後執行建立服務。",
    "children": [
      "fetch",
      "prepare",
      "authwf"
    ],
    "relation": "sequence",
    "related": []
  },
  "fetch": {
    "title": "取得交易資料",
    "desc": "先知道要替哪筆交易建立核決工作。交易 ID 本身不夠用來決定核決資格。",
    "children": [
      "identify",
      "txnData"
    ],
    "relation": "data",
    "related": []
  },
  "identify": {
    "title": "定位要處理的交易",
    "desc": "透過交易識別取得對應的交易資訊。示意交易 TXN-001 使用數值 ID 900001。",
    "children": [],
    "relation": "data",
    "related": []
  },
  "txnData": {
    "title": "取得交易條件",
    "desc": "取得交易碼、金額、幣別等資料；使用者與其他核決上下文還需要搭配 Request 或 Context。",
    "children": [],
    "relation": "data",
    "related": []
  },
  "prepare": {
    "title": "準備建立核決工作的輸入資料",
    "desc": "交易查詢結果與建立核決工作的 Request Model 格式不同，因此需整理及轉換。",
    "children": [
      "transactionRcm",
      "exceptions",
      "context",
      "workflow"
    ],
    "relation": "data",
    "related": []
  },
  "transactionRcm": {
    "title": "整理交易基本資料",
    "desc": "建立供核決服務使用的交易資料模型。直接 REST Prepare 已查未複製原 EJ status，預設 0。",
    "children": [],
    "relation": "data",
    "related": [
      "cleanup"
    ]
  },
  "exceptions": {
    "title": "整理需要核決的項目",
    "desc": "BB_0001 代表一般交易核決；其他 Exception ID 可代表獨立業務例外。",
    "children": [],
    "relation": "data",
    "related": [
      "normal",
      "exception"
    ]
  },
  "context": {
    "title": "整理使用者與核決上下文",
    "desc": "把後續需要的使用者、Unit、Authorizer 等上下文準備好；不等於此刻決定最終核准人員。",
    "children": [],
    "relation": "data",
    "related": []
  },
  "workflow": {
    "title": "組成服務輸入",
    "desc": "將交易基本資料、Exception Details 與相關上下文組合成 Queue Creation 服務的輸入。",
    "children": [],
    "relation": "data",
    "related": [
      "authwf"
    ]
  }
});
