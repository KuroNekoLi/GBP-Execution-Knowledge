registerData("flows/persist-per-path", {
  "title": "單一 Path 的保存步驟",
  "summary": "每組 Path 各自執行。保存順序依既有靜態研究。",
  "steps": [
    {"id": "masterBuild", "node": "masterBuild", "title": "建立 Master"},
    {"id": "masterSave", "node": "masterSave", "title": "保存 Master"},
    {"id": "detailBuild", "node": "detailBuild", "title": "建立對應 Detail", "detail": "persist-detail"}
  ]
});
