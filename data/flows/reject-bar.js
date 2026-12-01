registerData("flows/reject-bar", {
  "title": "保存拒絕結果與更新交易狀態",
  "summary": "共用 Stack 3：讀 EJ、操作檢核、實際 Queue 更新，再依條件處理後續。本圖只選正常 REST、通過檢核且抵達 flow_5.2 的配置路徑，不代表每筆必經或已提交。",
  "steps": [
    {
      "id": "fetch",
      "node": "rejectFetch"
    },
    {
      "id": "allowed",
      "node": "rejectAllowed"
    },
    {
      "id": "queue-update",
      "node": "rejectQueueUpdate"
    },
    {
      "id": "post",
      "node": "rejectPost",
      "detail": "reject-post"
    }
  ],
  "context": [
    "rejectBpmBoundary",
    "reject2686"
  ]
});
