registerData("flows/authorize-entry", {
  "title": "Authorize API 路由",
  "summary": "同一操作的兩種互斥 BFF API；依選擇顯示 HTTP 入口 → OP2 Mapping → BPM。",
  "steps": [
    {
      "id": "api-6039",
      "node": "authApi6039",
      "when": {
        "authorizeApi": "6039"
      }
    },
    {
      "id": "mapping-6039",
      "node": "authMapping6039",
      "when": {
        "authorizeApi": "6039"
      }
    },
    {
      "id": "bpm-6039",
      "node": "authBpm6039",
      "when": {
        "authorizeApi": "6039"
      },
      "detail": "checker-approve"
    },
    {
      "id": "api-6097",
      "node": "authApi6097",
      "when": {
        "authorizeApi": "6097"
      }
    },
    {
      "id": "mapping-6097",
      "node": "authMapping6097",
      "when": {
        "authorizeApi": "6097"
      }
    },
    {
      "id": "bpm-6097",
      "node": "authBpm6097",
      "when": {
        "authorizeApi": "6097"
      },
      "detail": "checker-approve-v2"
    }
  ]
});
