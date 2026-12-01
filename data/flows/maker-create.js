registerData("flows/maker-create", {
  "title": "Maker 建立交易",
  "summary": "選取新交易正常路徑；獨立 Save 非必經。",
  "steps": [
    {
      "id": "initialize",
      "node": "makerInitialize"
    },
    {
      "id": "form",
      "node": "makerForm"
    },
    {
      "id": "summary",
      "node": "makerSummary"
    }
  ]
});
