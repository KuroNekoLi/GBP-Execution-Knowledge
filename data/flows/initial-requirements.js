registerData("flows/initial-requirements", {
  "title": "查詢初始核決要求",
  "summary": "先組成交易條件，再查詢適用政策及初始核決要求。Slab、Matrix 概念與回應資料見 UMS 研究詳情。",
  "steps": [
    {
      "id": "request",
      "node": "request",
      "title": "整理交易的核決查詢條件"
    },
    {
      "id": "ums",
      "node": "ums",
      "title": "取得初始核決要求"
    }
  ],
  "context": [
    "slab",
    "matrix",
    "response"
  ]
});
