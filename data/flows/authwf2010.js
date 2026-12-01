registerData("flows/authwf2010", {
  "code": "AUTHWF2010",
  "title": "核決工作建立",
  "summary": "AUTHWF2010 內部 · BB_0001 正常主線",
  "context": ["binding", "creationService", "adapter", "tasklet", "cleanup", "iterate", "normal", "exception", "return"],
  "steps": [
    {"id": "query", "node": "initialQuery", "title": "查詢核決要求", "code": "BB_0001 · UMS", "detail": "initial-requirements"},
    {"id": "group", "node": "group", "title": "依 Path 分組"},
    {"id": "pathLoop", "node": "pathLoop", "title": "逐 Path 建立並保存", "detail": "persist-per-path"}
  ]
});
