registerData("nodes/requirements", {
  "request": {
    "title": "組成初始查詢條件",
    "desc": "以交易碼、金額、幣別、Channel、Host、Unit 等條件查詢初始核決要求。Stage=1 是建立初始工作，而非查詢後續核決階段。",
    "children": [],
    "relation": "data",
    "related": []
  },
  "ums": {
    "title": "向 UMS 查詢這筆交易的核決要求",
    "desc": "目前只有交易資料，還不知道核決資格與人數。初始查詢以 Stage 1 的交易條件取得適用核決要求。",
    "children": [
      "dispatch",
      "response"
    ],
    "relation": "data",
    "related": []
  },
  "dispatch": {
    "title": "執行 UMS 初始資格查詢",
    "desc": "已追查存在 Admin REST 與本機 TransactionAuthorizationServices.getInitialAuthorizers() 的路徑。",
    "children": [
      "slab",
      "matrix"
    ],
    "relation": "data",
    "related": []
  },
  "slab": {
    "title": "找出適用的 Matrix",
    "desc": "Slab 根據交易條件選擇適用的 Matrix；不是直接指定哪位 Checker 核准。",
    "children": [],
    "relation": "data",
    "related": [
      "matrix"
    ]
  },
  "matrix": {
    "title": "讀取核決規則",
    "desc": "依適用 Matrix 取得 Path、Stage、Level、要求人數等規則。",
    "children": [],
    "relation": "data",
    "related": [
      "response"
    ]
  },
  "response": {
    "title": "回傳初始核決要求",
    "desc": "UMS 回傳建立 Queue 所需資料，例如 Matrix ID、Version、Approver 與 Stage 資訊。此時仍未建立 Queue。",
    "children": [],
    "relation": "data",
    "related": [
      "convert"
    ]
  },
  "initialQuery": {
    "title": "查詢核決要求",
    "desc": "BAR Tasklet 組成查詢條件，再取得初始核決規則。",
    "children": [
      "request",
      "ums"
    ],
    "relation": "sequence",
    "related": []
  }
});
