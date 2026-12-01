registerData("flows/initial-requirements", {
  "title": "查詢初始核決要求",
  "summary": "Tasklet 先組成查詢條件，再向 UMS 查詢。",
  "steps": [
    {"id": "request", "node": "request"},
    {"id": "ums", "node": "ums", "title": "向 UMS 查詢初始資格"}
  ]
});
