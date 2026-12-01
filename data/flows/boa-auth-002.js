registerData("flows/boa-auth-002", {
  "code": "BOA_AUTH_002",
  "title": "建立核決工作",
  "summary": "BAR REST 配置分派至 process_BAR_011，以下為該流程的主步驟。",
  "context": ["rest", "process"],
  "steps": [
    {"id": "fetch", "node": "fetch"},
    {"id": "prepare", "node": "prepare", "title": "整理核決輸入"},
    {"id": "authwf2010", "node": "authwf", "title": "執行核決工作流程", "detail": "authwf2010"}
  ]
});
