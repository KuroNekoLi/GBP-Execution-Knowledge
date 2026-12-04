registerData("flows/initialize-entry", {
  "title": "Initialize API 路由",
  "summary": "互斥 API；URI + entry OP → Mapping → BPM。",
  "steps": [
    {
      "id": "api-6037",
      "node": "makerApi6037",
      "when": {
        "initializeApi": "6037"
      }
    },
    {
      "id": "mapping-6037",
      "node": "makerMapping6037",
      "when": {
        "initializeApi": "6037"
      }
    },
    {
      "id": "bpm-6037",
      "node": "makerBpm6037",
      "when": {
        "initializeApi": "6037"
      },
      "detail": "maker-create"
    },
    {
      "id": "api-100000",
      "node": "makerApi100000",
      "when": {
        "initializeApi": "100000"
      }
    },
    {
      "id": "mapping-100000",
      "node": "makerMapping100000",
      "when": {
        "initializeApi": "100000"
      }
    },
    {
      "id": "bpm-100000",
      "node": "makerBpm100000",
      "when": {
        "initializeApi": "100000"
      },
      "detail": "maker-create-v2"
    },
    {
      "id": "form",
      "node": "makerForm",
      "title": "Maker 填寫表單（後續人工作業）"
    },
    {
      "id": "summary",
      "node": "makerSummary",
      "title": "Maker 檢視 Summary（後續人工作業）"
    }
  ]
});
