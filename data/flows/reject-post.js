registerData("flows/reject-post", {
  "title": "依條件處理拒絕後續",
  "summary": "Reject 可抵達 flow_5.0；此處選 REST skipBpm=true 且抵達 flow_5.2 的靜態路徑。第一格表示配置的略過效果，不是執行被略過服務。",
  "steps": [
    {
      "id": "skip-bpm",
      "node": "rejectSkipBpm"
    },
    {
      "id": "ej-update",
      "node": "rejectEJUpdate"
    }
  ],
  "context": [
    "rejectBpmBoundary"
  ]
});
