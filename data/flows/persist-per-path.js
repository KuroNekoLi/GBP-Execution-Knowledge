registerData("flows/persist-per-path", {
  "title": "單一 Path 的保存步驟",
  "summary": "每組 Path：先組成並保存 Master，再建立對應 Detail；展開可見原有保存順序。",
  "steps": [
    {
      "id": "masterBuild",
      "node": "masterBuild",
      "title": "組成核決工作主紀錄"
    },
    {
      "id": "masterSave",
      "node": "masterSave",
      "title": "保存核決工作主紀錄"
    },
    {
      "id": "detailBuild",
      "node": "detailBuild",
      "title": "建立對應核決明細",
      "detail": "persist-detail"
    }
  ],
  "context": [
    "convert",
    "masterRow",
    "detailRow",
    "join"
  ]
});
