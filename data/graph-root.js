registerData("graph-root", {
  "root": "maker-checker",
  "title": "GBP 執行流程知識庫",
  "references": [
    "architectureRoles",
    "fourEye",
    "queueStateLifecycle",
    "claimBoundary",
    "lifecycleReview",
    "root",
    "confirm",
    "convert",
    "persist",
    "join",
    "evidence",
    "checkerApprove",
    "approveCheck",
    "approveFinal",
    "approveSave",
    "matrix",
    "slab",
    "response",
    "approveStageCalc",
    "approvePathCalc",
    "approveOverall",
    "approveUpdateConcept",
    "approveBpmBoundary",
    "sendBackRound",
    "makerResume",
    "makerNextEntry",
    "reject2686",
    "rejectCompare",
    "rejectBpmBoundary"
  ],
  "review": "lifecycleReview",
  "defaultScenario": "approve-yes",
  "scenarios": [
    {
      "id": "approve-yes",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "yes",
        "exceptionRaised": "no",
        "menuInitiation": "n/a"
      },
      "label": "Approve｜最終核准",
      "scope": "v187 · rekey 通過 · approvalCompleted=yes · 無例外"
    },
    {
      "id": "approve-exception",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "yes",
        "exceptionRaised": "yes",
        "menuInitiation": "n/a"
      },
      "label": "Approve｜業務例外",
      "scope": "v187 · rekey 通過 · approvalCompleted=yes · exceptionRaised=yes"
    },
    {
      "id": "approve-exception-unknown",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "yes",
        "exceptionRaised": "unknown",
        "menuInitiation": "n/a"
      },
      "label": "Approve｜例外結果待查",
      "scope": "AUTH003 後結果未確認，停止展示後續路徑；非實際終止操作"
    },
    {
      "id": "approve-no",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "no",
        "exceptionRaised": "n/a",
        "menuInitiation": "n/a"
      },
      "label": "Approve｜尚未滿足",
      "scope": "v187 · rekey 通過 · approvalCompleted=no"
    },
    {
      "id": "approve-unknown",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "unknown",
        "exceptionRaised": "n/a",
        "menuInitiation": "n/a"
      },
      "label": "Approve｜結果待查",
      "scope": "預判結果缺失／未驗證；圖停在判斷點，不當作 no"
    },
    {
      "id": "sendback",
      "values": {
        "authorizerAction": "sendBack",
        "approvalCompleted": "n/a",
        "exceptionRaised": "n/a",
        "menuInitiation": "yes"
      },
      "label": "Send Back｜回 captureForm",
      "scope": "v187 正常退回；User BPM v146 menuInitiation=yes；Maker 人工接續為另一操作"
    },
    {
      "id": "sendback-initiate",
      "values": {
        "authorizerAction": "sendBack",
        "approvalCompleted": "n/a",
        "exceptionRaised": "n/a",
        "menuInitiation": "no"
      },
      "label": "Send Back｜回 initiate",
      "scope": "v187 正常退回；User BPM v146 menuInitiation=no；非新建 Instance"
    },
    {
      "id": "reject",
      "values": {
        "authorizerAction": "reject",
        "approvalCompleted": "n/a",
        "exceptionRaised": "n/a",
        "menuInitiation": "n/a"
      },
      "label": "Reject｜拒絕",
      "scope": "v187 · rekey 通過 · OP4 → AUTH008 → 通知"
    }
  ]
});
