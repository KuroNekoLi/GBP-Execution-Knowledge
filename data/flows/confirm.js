registerData("flows/confirm", {
  "code": "Confirm v186",
  "title": "交易送審",
  "summary": "需核決且執行成功的分支",
  "source": "v4.1 · v7 P10／既有 Confirm v186 靜態證據",
  "steps": [
    {"id": "need", "node": "need"},
    {"id": "ej20", "node": "ej20"},
    {"id": "put", "node": "put"},
    {"id": "boa-auth-002", "node": "bff", "title": "建立核決工作", "detail": "boa-auth-002"},
    {"id": "boa-bpm-008", "node": "navigate", "title": "推進至等待核決"}
  ]
});
