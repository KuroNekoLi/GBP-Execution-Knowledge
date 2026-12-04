registerData("flows/confirm-entry", {
  "title": "Confirm API 路由",
  "summary": "互斥 API；URI + entry OP → Mapping → BPM。",
  "steps": [
    {
      "id": "api-6038",
      "node": "makerApi6038",
      "when": {
        "confirmApi": "6038"
      }
    },
    {
      "id": "mapping-6038",
      "node": "makerMapping6038",
      "when": {
        "confirmApi": "6038"
      }
    },
    {
      "id": "bpm-6038",
      "node": "makerBpm6038",
      "when": {
        "confirmApi": "6038"
      },
      "detail": "confirm"
    },
    {
      "id": "api-100030",
      "node": "makerApi100030",
      "when": {
        "confirmApi": "100030"
      }
    },
    {
      "id": "mapping-100030",
      "node": "makerMapping100030",
      "when": {
        "confirmApi": "100030"
      }
    },
    {
      "id": "bpm-100030",
      "node": "makerBpm100030",
      "when": {
        "confirmApi": "100030"
      },
      "detail": "save-confirm-wrapper"
    }
  ]
});
