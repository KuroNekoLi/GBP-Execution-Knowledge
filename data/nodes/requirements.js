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
    "desc": "UMS 根據交易條件取得初始核決要求。Slab 負責匹配適用政策，Matrix 描述 Path、Stage、Level、Count；結果供 BAR 建立本筆交易的 Queue，尚未建立工作或 User Task。",
    "children": [
      "dispatch",
      "response"
    ],
    "relation": "data",
    "related": [
      "slab",
      "matrix",
      "response",
      "convert"
    ]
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
    "desc": "Slab 描述政策適用條件，例如交易碼、金額、幣別與相關上下文；匹配結果參照 Matrix，不是直接指定核准人員。",
    "children": [],
    "relation": "data",
    "related": [
      "matrix"
    ]
  },
  "matrix": {
    "title": "讀取核決規則",
    "desc": "Matrix 描述核決政策：Path 是核決路徑，Stage 是核決階段，Level 是資格，Count 是要求人數。要求一位核決者不代表只有一位候選人。",
    "children": [],
    "relation": "data",
    "related": [
      "response",
      "slab",
      "checkerQueue",
      "stageInfo",
      "architectureRoles",
      "fourEye"
    ]
  },
  "response": {
    "title": "回傳初始核決要求",
    "desc": "把適用的 Matrix ID、Version、Path、初始 Stage、資格與人數等要求回傳 BAR。這是規則運算結果，不是已保存的核決紀錄。",
    "children": [],
    "relation": "data",
    "related": [
      "convert",
      "group",
      "masterBuild",
      "detailBuild"
    ]
  },
  "initialQuery": {
    "title": "查詢核決要求",
    "desc": "建立核決工作之前，BAR 必須知道這筆交易適用哪套政策、目前階段需要什麼資格及多少人。先組成查詢條件，再由 UMS 取得初始核決要求。",
    "children": [
      "request",
      "ums"
    ],
    "relation": "sequence",
    "related": [
      "matrix",
      "convert"
    ]
  }
});
