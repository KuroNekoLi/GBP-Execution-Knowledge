registerData("flows/maker-rework", {
  "title": "Maker 接續與重新送審",
  "summary": "同一 EJ 與 Instance；以下選定人工接續至可確認位置的正常教學路徑，並非每筆必經相同 API。",
  "steps": [
    {
      "id": "find",
      "node": "makerFindReturned"
    },
    {
      "id": "resume",
      "node": "makerResume"
    },
    {
      "id": "restore",
      "node": "makerRestore"
    },
    {
      "id": "edit",
      "node": "makerEditReturned"
    },
    {
      "id": "next",
      "node": "makerNextEntry"
    },
    {
      "id": "resubmit",
      "node": "sendBackRound",
      "revisit": "maker-submit"
    }
  ]
});
