registerData("graph-root", {
  "root": "maker-checker",
  "title": "GBP 執行流程知識庫",
  "references": [
    "v3TransactionMappings",
    "v2Architecture",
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
    "rejectBpmBoundary",
    "sharedAuth001",
    "sharedAuth002",
    "sharedEj001",
    "sharedEj006",
    "sharedBpm008",
    "sharedBpm009"
  ],
  "review": "lifecycleReview",
  "defaultScenario": "approve-yes--6037-6038-create",
  "scenarios": [
    {
      "id": "approve-yes",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "yes",
        "exceptionRaised": "no",
        "menuInitiation": "n/a",
        "authorizeApi": "6039",
        "rekeyValidated": "yes",
        "initializeApi": "6037",
        "confirmApi": "6038",
        "confirmRoute": "put"
      },
      "label": "6039 · Approve｜最終核准",
      "scope": "v187 · rekey 通過 · approvalCompleted=yes · 無例外"
    },
    {
      "id": "approve-yes--6037-6038-create",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "yes",
        "exceptionRaised": "no",
        "menuInitiation": "n/a",
        "authorizeApi": "6039",
        "rekeyValidated": "yes",
        "initializeApi": "6037",
        "confirmApi": "6038",
        "confirmRoute": "create"
      },
      "label": "6039 · Approve｜最終核准",
      "scope": "v187 · rekey 通過 · approvalCompleted=yes · 無例外"
    },
    {
      "id": "approve-yes--6037-100030-create",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "yes",
        "exceptionRaised": "no",
        "menuInitiation": "n/a",
        "authorizeApi": "6039",
        "rekeyValidated": "yes",
        "initializeApi": "6037",
        "confirmApi": "100030",
        "confirmRoute": "create"
      },
      "label": "6039 · Approve｜最終核准",
      "scope": "v187 · rekey 通過 · approvalCompleted=yes · 無例外"
    },
    {
      "id": "approve-yes--100000-6038-put",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "yes",
        "exceptionRaised": "no",
        "menuInitiation": "n/a",
        "authorizeApi": "6039",
        "rekeyValidated": "yes",
        "initializeApi": "100000",
        "confirmApi": "6038",
        "confirmRoute": "put"
      },
      "label": "6039 · Approve｜最終核准",
      "scope": "v187 · rekey 通過 · approvalCompleted=yes · 無例外"
    },
    {
      "id": "approve-yes--100000-6038-create",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "yes",
        "exceptionRaised": "no",
        "menuInitiation": "n/a",
        "authorizeApi": "6039",
        "rekeyValidated": "yes",
        "initializeApi": "100000",
        "confirmApi": "6038",
        "confirmRoute": "create"
      },
      "label": "6039 · Approve｜最終核准",
      "scope": "v187 · rekey 通過 · approvalCompleted=yes · 無例外"
    },
    {
      "id": "approve-yes--100000-100030-create",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "yes",
        "exceptionRaised": "no",
        "menuInitiation": "n/a",
        "authorizeApi": "6039",
        "rekeyValidated": "yes",
        "initializeApi": "100000",
        "confirmApi": "100030",
        "confirmRoute": "create"
      },
      "label": "6039 · Approve｜最終核准",
      "scope": "v187 · rekey 通過 · approvalCompleted=yes · 無例外"
    },
    {
      "id": "approve-exception",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "yes",
        "exceptionRaised": "yes",
        "menuInitiation": "n/a",
        "authorizeApi": "6039",
        "rekeyValidated": "yes",
        "initializeApi": "6037",
        "confirmApi": "6038",
        "confirmRoute": "put"
      },
      "label": "6039 · Approve｜業務例外",
      "scope": "v187 · rekey 通過 · approvalCompleted=yes · exceptionRaised=yes"
    },
    {
      "id": "approve-exception--6037-6038-create",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "yes",
        "exceptionRaised": "yes",
        "menuInitiation": "n/a",
        "authorizeApi": "6039",
        "rekeyValidated": "yes",
        "initializeApi": "6037",
        "confirmApi": "6038",
        "confirmRoute": "create"
      },
      "label": "6039 · Approve｜業務例外",
      "scope": "v187 · rekey 通過 · approvalCompleted=yes · exceptionRaised=yes"
    },
    {
      "id": "approve-exception--6037-100030-create",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "yes",
        "exceptionRaised": "yes",
        "menuInitiation": "n/a",
        "authorizeApi": "6039",
        "rekeyValidated": "yes",
        "initializeApi": "6037",
        "confirmApi": "100030",
        "confirmRoute": "create"
      },
      "label": "6039 · Approve｜業務例外",
      "scope": "v187 · rekey 通過 · approvalCompleted=yes · exceptionRaised=yes"
    },
    {
      "id": "approve-exception--100000-6038-put",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "yes",
        "exceptionRaised": "yes",
        "menuInitiation": "n/a",
        "authorizeApi": "6039",
        "rekeyValidated": "yes",
        "initializeApi": "100000",
        "confirmApi": "6038",
        "confirmRoute": "put"
      },
      "label": "6039 · Approve｜業務例外",
      "scope": "v187 · rekey 通過 · approvalCompleted=yes · exceptionRaised=yes"
    },
    {
      "id": "approve-exception--100000-6038-create",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "yes",
        "exceptionRaised": "yes",
        "menuInitiation": "n/a",
        "authorizeApi": "6039",
        "rekeyValidated": "yes",
        "initializeApi": "100000",
        "confirmApi": "6038",
        "confirmRoute": "create"
      },
      "label": "6039 · Approve｜業務例外",
      "scope": "v187 · rekey 通過 · approvalCompleted=yes · exceptionRaised=yes"
    },
    {
      "id": "approve-exception--100000-100030-create",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "yes",
        "exceptionRaised": "yes",
        "menuInitiation": "n/a",
        "authorizeApi": "6039",
        "rekeyValidated": "yes",
        "initializeApi": "100000",
        "confirmApi": "100030",
        "confirmRoute": "create"
      },
      "label": "6039 · Approve｜業務例外",
      "scope": "v187 · rekey 通過 · approvalCompleted=yes · exceptionRaised=yes"
    },
    {
      "id": "approve-exception-unknown",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "yes",
        "exceptionRaised": "unknown",
        "menuInitiation": "n/a",
        "authorizeApi": "6039",
        "rekeyValidated": "yes",
        "initializeApi": "6037",
        "confirmApi": "6038",
        "confirmRoute": "put"
      },
      "label": "6039 · Approve｜例外結果待查",
      "scope": "AUTH003 後結果未確認，停止展示後續路徑；非實際終止操作"
    },
    {
      "id": "approve-exception-unknown--6037-6038-create",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "yes",
        "exceptionRaised": "unknown",
        "menuInitiation": "n/a",
        "authorizeApi": "6039",
        "rekeyValidated": "yes",
        "initializeApi": "6037",
        "confirmApi": "6038",
        "confirmRoute": "create"
      },
      "label": "6039 · Approve｜例外結果待查",
      "scope": "AUTH003 後結果未確認，停止展示後續路徑；非實際終止操作"
    },
    {
      "id": "approve-exception-unknown--6037-100030-create",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "yes",
        "exceptionRaised": "unknown",
        "menuInitiation": "n/a",
        "authorizeApi": "6039",
        "rekeyValidated": "yes",
        "initializeApi": "6037",
        "confirmApi": "100030",
        "confirmRoute": "create"
      },
      "label": "6039 · Approve｜例外結果待查",
      "scope": "AUTH003 後結果未確認，停止展示後續路徑；非實際終止操作"
    },
    {
      "id": "approve-exception-unknown--100000-6038-put",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "yes",
        "exceptionRaised": "unknown",
        "menuInitiation": "n/a",
        "authorizeApi": "6039",
        "rekeyValidated": "yes",
        "initializeApi": "100000",
        "confirmApi": "6038",
        "confirmRoute": "put"
      },
      "label": "6039 · Approve｜例外結果待查",
      "scope": "AUTH003 後結果未確認，停止展示後續路徑；非實際終止操作"
    },
    {
      "id": "approve-exception-unknown--100000-6038-create",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "yes",
        "exceptionRaised": "unknown",
        "menuInitiation": "n/a",
        "authorizeApi": "6039",
        "rekeyValidated": "yes",
        "initializeApi": "100000",
        "confirmApi": "6038",
        "confirmRoute": "create"
      },
      "label": "6039 · Approve｜例外結果待查",
      "scope": "AUTH003 後結果未確認，停止展示後續路徑；非實際終止操作"
    },
    {
      "id": "approve-exception-unknown--100000-100030-create",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "yes",
        "exceptionRaised": "unknown",
        "menuInitiation": "n/a",
        "authorizeApi": "6039",
        "rekeyValidated": "yes",
        "initializeApi": "100000",
        "confirmApi": "100030",
        "confirmRoute": "create"
      },
      "label": "6039 · Approve｜例外結果待查",
      "scope": "AUTH003 後結果未確認，停止展示後續路徑；非實際終止操作"
    },
    {
      "id": "approve-no",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "no",
        "exceptionRaised": "n/a",
        "menuInitiation": "n/a",
        "authorizeApi": "6039",
        "rekeyValidated": "yes",
        "initializeApi": "6037",
        "confirmApi": "6038",
        "confirmRoute": "put"
      },
      "label": "6039 · Approve｜尚未滿足",
      "scope": "v187 · rekey 通過 · approvalCompleted=no"
    },
    {
      "id": "approve-no--6037-6038-create",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "no",
        "exceptionRaised": "n/a",
        "menuInitiation": "n/a",
        "authorizeApi": "6039",
        "rekeyValidated": "yes",
        "initializeApi": "6037",
        "confirmApi": "6038",
        "confirmRoute": "create"
      },
      "label": "6039 · Approve｜尚未滿足",
      "scope": "v187 · rekey 通過 · approvalCompleted=no"
    },
    {
      "id": "approve-no--6037-100030-create",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "no",
        "exceptionRaised": "n/a",
        "menuInitiation": "n/a",
        "authorizeApi": "6039",
        "rekeyValidated": "yes",
        "initializeApi": "6037",
        "confirmApi": "100030",
        "confirmRoute": "create"
      },
      "label": "6039 · Approve｜尚未滿足",
      "scope": "v187 · rekey 通過 · approvalCompleted=no"
    },
    {
      "id": "approve-no--100000-6038-put",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "no",
        "exceptionRaised": "n/a",
        "menuInitiation": "n/a",
        "authorizeApi": "6039",
        "rekeyValidated": "yes",
        "initializeApi": "100000",
        "confirmApi": "6038",
        "confirmRoute": "put"
      },
      "label": "6039 · Approve｜尚未滿足",
      "scope": "v187 · rekey 通過 · approvalCompleted=no"
    },
    {
      "id": "approve-no--100000-6038-create",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "no",
        "exceptionRaised": "n/a",
        "menuInitiation": "n/a",
        "authorizeApi": "6039",
        "rekeyValidated": "yes",
        "initializeApi": "100000",
        "confirmApi": "6038",
        "confirmRoute": "create"
      },
      "label": "6039 · Approve｜尚未滿足",
      "scope": "v187 · rekey 通過 · approvalCompleted=no"
    },
    {
      "id": "approve-no--100000-100030-create",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "no",
        "exceptionRaised": "n/a",
        "menuInitiation": "n/a",
        "authorizeApi": "6039",
        "rekeyValidated": "yes",
        "initializeApi": "100000",
        "confirmApi": "100030",
        "confirmRoute": "create"
      },
      "label": "6039 · Approve｜尚未滿足",
      "scope": "v187 · rekey 通過 · approvalCompleted=no"
    },
    {
      "id": "approve-unknown",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "unknown",
        "exceptionRaised": "n/a",
        "menuInitiation": "n/a",
        "authorizeApi": "6039",
        "rekeyValidated": "yes",
        "initializeApi": "6037",
        "confirmApi": "6038",
        "confirmRoute": "put"
      },
      "label": "6039 · Approve｜結果待查",
      "scope": "預判結果缺失／未驗證；圖停在判斷點，不當作 no"
    },
    {
      "id": "approve-unknown--6037-6038-create",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "unknown",
        "exceptionRaised": "n/a",
        "menuInitiation": "n/a",
        "authorizeApi": "6039",
        "rekeyValidated": "yes",
        "initializeApi": "6037",
        "confirmApi": "6038",
        "confirmRoute": "create"
      },
      "label": "6039 · Approve｜結果待查",
      "scope": "預判結果缺失／未驗證；圖停在判斷點，不當作 no"
    },
    {
      "id": "approve-unknown--6037-100030-create",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "unknown",
        "exceptionRaised": "n/a",
        "menuInitiation": "n/a",
        "authorizeApi": "6039",
        "rekeyValidated": "yes",
        "initializeApi": "6037",
        "confirmApi": "100030",
        "confirmRoute": "create"
      },
      "label": "6039 · Approve｜結果待查",
      "scope": "預判結果缺失／未驗證；圖停在判斷點，不當作 no"
    },
    {
      "id": "approve-unknown--100000-6038-put",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "unknown",
        "exceptionRaised": "n/a",
        "menuInitiation": "n/a",
        "authorizeApi": "6039",
        "rekeyValidated": "yes",
        "initializeApi": "100000",
        "confirmApi": "6038",
        "confirmRoute": "put"
      },
      "label": "6039 · Approve｜結果待查",
      "scope": "預判結果缺失／未驗證；圖停在判斷點，不當作 no"
    },
    {
      "id": "approve-unknown--100000-6038-create",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "unknown",
        "exceptionRaised": "n/a",
        "menuInitiation": "n/a",
        "authorizeApi": "6039",
        "rekeyValidated": "yes",
        "initializeApi": "100000",
        "confirmApi": "6038",
        "confirmRoute": "create"
      },
      "label": "6039 · Approve｜結果待查",
      "scope": "預判結果缺失／未驗證；圖停在判斷點，不當作 no"
    },
    {
      "id": "approve-unknown--100000-100030-create",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "unknown",
        "exceptionRaised": "n/a",
        "menuInitiation": "n/a",
        "authorizeApi": "6039",
        "rekeyValidated": "yes",
        "initializeApi": "100000",
        "confirmApi": "100030",
        "confirmRoute": "create"
      },
      "label": "6039 · Approve｜結果待查",
      "scope": "預判結果缺失／未驗證；圖停在判斷點，不當作 no"
    },
    {
      "id": "sendback",
      "values": {
        "authorizerAction": "sendBack",
        "approvalCompleted": "n/a",
        "exceptionRaised": "n/a",
        "menuInitiation": "yes",
        "authorizeApi": "6039",
        "rekeyValidated": "yes",
        "initializeApi": "6037",
        "confirmApi": "6038",
        "confirmRoute": "put"
      },
      "label": "6039 · Send Back｜回 captureForm",
      "scope": "v187 正常退回；User BPM v146 menuInitiation=yes；Maker 人工接續為另一操作"
    },
    {
      "id": "sendback--6037-6038-create",
      "values": {
        "authorizerAction": "sendBack",
        "approvalCompleted": "n/a",
        "exceptionRaised": "n/a",
        "menuInitiation": "yes",
        "authorizeApi": "6039",
        "rekeyValidated": "yes",
        "initializeApi": "6037",
        "confirmApi": "6038",
        "confirmRoute": "create"
      },
      "label": "6039 · Send Back｜回 captureForm",
      "scope": "v187 正常退回；User BPM v146 menuInitiation=yes；Maker 人工接續為另一操作"
    },
    {
      "id": "sendback--6037-100030-create",
      "values": {
        "authorizerAction": "sendBack",
        "approvalCompleted": "n/a",
        "exceptionRaised": "n/a",
        "menuInitiation": "yes",
        "authorizeApi": "6039",
        "rekeyValidated": "yes",
        "initializeApi": "6037",
        "confirmApi": "100030",
        "confirmRoute": "create"
      },
      "label": "6039 · Send Back｜回 captureForm",
      "scope": "v187 正常退回；User BPM v146 menuInitiation=yes；Maker 人工接續為另一操作"
    },
    {
      "id": "sendback--100000-6038-put",
      "values": {
        "authorizerAction": "sendBack",
        "approvalCompleted": "n/a",
        "exceptionRaised": "n/a",
        "menuInitiation": "yes",
        "authorizeApi": "6039",
        "rekeyValidated": "yes",
        "initializeApi": "100000",
        "confirmApi": "6038",
        "confirmRoute": "put"
      },
      "label": "6039 · Send Back｜回 captureForm",
      "scope": "v187 正常退回；User BPM v146 menuInitiation=yes；Maker 人工接續為另一操作"
    },
    {
      "id": "sendback--100000-6038-create",
      "values": {
        "authorizerAction": "sendBack",
        "approvalCompleted": "n/a",
        "exceptionRaised": "n/a",
        "menuInitiation": "yes",
        "authorizeApi": "6039",
        "rekeyValidated": "yes",
        "initializeApi": "100000",
        "confirmApi": "6038",
        "confirmRoute": "create"
      },
      "label": "6039 · Send Back｜回 captureForm",
      "scope": "v187 正常退回；User BPM v146 menuInitiation=yes；Maker 人工接續為另一操作"
    },
    {
      "id": "sendback--100000-100030-create",
      "values": {
        "authorizerAction": "sendBack",
        "approvalCompleted": "n/a",
        "exceptionRaised": "n/a",
        "menuInitiation": "yes",
        "authorizeApi": "6039",
        "rekeyValidated": "yes",
        "initializeApi": "100000",
        "confirmApi": "100030",
        "confirmRoute": "create"
      },
      "label": "6039 · Send Back｜回 captureForm",
      "scope": "v187 正常退回；User BPM v146 menuInitiation=yes；Maker 人工接續為另一操作"
    },
    {
      "id": "sendback-initiate",
      "values": {
        "authorizerAction": "sendBack",
        "approvalCompleted": "n/a",
        "exceptionRaised": "n/a",
        "menuInitiation": "no",
        "authorizeApi": "6039",
        "rekeyValidated": "yes",
        "initializeApi": "6037",
        "confirmApi": "6038",
        "confirmRoute": "put"
      },
      "label": "6039 · Send Back｜回 initiate",
      "scope": "v187 正常退回；User BPM v146 menuInitiation=no；非新建 Instance"
    },
    {
      "id": "sendback-initiate--6037-6038-create",
      "values": {
        "authorizerAction": "sendBack",
        "approvalCompleted": "n/a",
        "exceptionRaised": "n/a",
        "menuInitiation": "no",
        "authorizeApi": "6039",
        "rekeyValidated": "yes",
        "initializeApi": "6037",
        "confirmApi": "6038",
        "confirmRoute": "create"
      },
      "label": "6039 · Send Back｜回 initiate",
      "scope": "v187 正常退回；User BPM v146 menuInitiation=no；非新建 Instance"
    },
    {
      "id": "sendback-initiate--6037-100030-create",
      "values": {
        "authorizerAction": "sendBack",
        "approvalCompleted": "n/a",
        "exceptionRaised": "n/a",
        "menuInitiation": "no",
        "authorizeApi": "6039",
        "rekeyValidated": "yes",
        "initializeApi": "6037",
        "confirmApi": "100030",
        "confirmRoute": "create"
      },
      "label": "6039 · Send Back｜回 initiate",
      "scope": "v187 正常退回；User BPM v146 menuInitiation=no；非新建 Instance"
    },
    {
      "id": "sendback-initiate--100000-6038-put",
      "values": {
        "authorizerAction": "sendBack",
        "approvalCompleted": "n/a",
        "exceptionRaised": "n/a",
        "menuInitiation": "no",
        "authorizeApi": "6039",
        "rekeyValidated": "yes",
        "initializeApi": "100000",
        "confirmApi": "6038",
        "confirmRoute": "put"
      },
      "label": "6039 · Send Back｜回 initiate",
      "scope": "v187 正常退回；User BPM v146 menuInitiation=no；非新建 Instance"
    },
    {
      "id": "sendback-initiate--100000-6038-create",
      "values": {
        "authorizerAction": "sendBack",
        "approvalCompleted": "n/a",
        "exceptionRaised": "n/a",
        "menuInitiation": "no",
        "authorizeApi": "6039",
        "rekeyValidated": "yes",
        "initializeApi": "100000",
        "confirmApi": "6038",
        "confirmRoute": "create"
      },
      "label": "6039 · Send Back｜回 initiate",
      "scope": "v187 正常退回；User BPM v146 menuInitiation=no；非新建 Instance"
    },
    {
      "id": "sendback-initiate--100000-100030-create",
      "values": {
        "authorizerAction": "sendBack",
        "approvalCompleted": "n/a",
        "exceptionRaised": "n/a",
        "menuInitiation": "no",
        "authorizeApi": "6039",
        "rekeyValidated": "yes",
        "initializeApi": "100000",
        "confirmApi": "100030",
        "confirmRoute": "create"
      },
      "label": "6039 · Send Back｜回 initiate",
      "scope": "v187 正常退回；User BPM v146 menuInitiation=no；非新建 Instance"
    },
    {
      "id": "reject",
      "values": {
        "authorizerAction": "reject",
        "approvalCompleted": "n/a",
        "exceptionRaised": "n/a",
        "menuInitiation": "n/a",
        "authorizeApi": "6039",
        "rekeyValidated": "yes",
        "initializeApi": "6037",
        "confirmApi": "6038",
        "confirmRoute": "put"
      },
      "label": "6039 · Reject｜拒絕",
      "scope": "v187 · rekey 通過 · OP4 → AUTH008 → 通知"
    },
    {
      "id": "reject--6037-6038-create",
      "values": {
        "authorizerAction": "reject",
        "approvalCompleted": "n/a",
        "exceptionRaised": "n/a",
        "menuInitiation": "n/a",
        "authorizeApi": "6039",
        "rekeyValidated": "yes",
        "initializeApi": "6037",
        "confirmApi": "6038",
        "confirmRoute": "create"
      },
      "label": "6039 · Reject｜拒絕",
      "scope": "v187 · rekey 通過 · OP4 → AUTH008 → 通知"
    },
    {
      "id": "reject--6037-100030-create",
      "values": {
        "authorizerAction": "reject",
        "approvalCompleted": "n/a",
        "exceptionRaised": "n/a",
        "menuInitiation": "n/a",
        "authorizeApi": "6039",
        "rekeyValidated": "yes",
        "initializeApi": "6037",
        "confirmApi": "100030",
        "confirmRoute": "create"
      },
      "label": "6039 · Reject｜拒絕",
      "scope": "v187 · rekey 通過 · OP4 → AUTH008 → 通知"
    },
    {
      "id": "reject--100000-6038-put",
      "values": {
        "authorizerAction": "reject",
        "approvalCompleted": "n/a",
        "exceptionRaised": "n/a",
        "menuInitiation": "n/a",
        "authorizeApi": "6039",
        "rekeyValidated": "yes",
        "initializeApi": "100000",
        "confirmApi": "6038",
        "confirmRoute": "put"
      },
      "label": "6039 · Reject｜拒絕",
      "scope": "v187 · rekey 通過 · OP4 → AUTH008 → 通知"
    },
    {
      "id": "reject--100000-6038-create",
      "values": {
        "authorizerAction": "reject",
        "approvalCompleted": "n/a",
        "exceptionRaised": "n/a",
        "menuInitiation": "n/a",
        "authorizeApi": "6039",
        "rekeyValidated": "yes",
        "initializeApi": "100000",
        "confirmApi": "6038",
        "confirmRoute": "create"
      },
      "label": "6039 · Reject｜拒絕",
      "scope": "v187 · rekey 通過 · OP4 → AUTH008 → 通知"
    },
    {
      "id": "reject--100000-100030-create",
      "values": {
        "authorizerAction": "reject",
        "approvalCompleted": "n/a",
        "exceptionRaised": "n/a",
        "menuInitiation": "n/a",
        "authorizeApi": "6039",
        "rekeyValidated": "yes",
        "initializeApi": "100000",
        "confirmApi": "100030",
        "confirmRoute": "create"
      },
      "label": "6039 · Reject｜拒絕",
      "scope": "v187 · rekey 通過 · OP4 → AUTH008 → 通知"
    },
    {
      "id": "v2-approve-yes",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "yes",
        "exceptionRaised": "no",
        "menuInitiation": "n/a",
        "authorizeApi": "6097",
        "rekeyValidated": "yes",
        "initializeApi": "6037",
        "confirmApi": "6038",
        "confirmRoute": "put"
      },
      "label": "6097 · Approve｜最終核准",
      "scope": "6097 · BOA_UTLC_SRVC_PRCSS_003_v2 · v2 · 保存 BPMN 選定分支；非 runtime trace"
    },
    {
      "id": "v2-approve-yes--6037-6038-create",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "yes",
        "exceptionRaised": "no",
        "menuInitiation": "n/a",
        "authorizeApi": "6097",
        "rekeyValidated": "yes",
        "initializeApi": "6037",
        "confirmApi": "6038",
        "confirmRoute": "create"
      },
      "label": "6097 · Approve｜最終核准",
      "scope": "6097 · BOA_UTLC_SRVC_PRCSS_003_v2 · v2 · 保存 BPMN 選定分支；非 runtime trace"
    },
    {
      "id": "v2-approve-yes--6037-100030-create",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "yes",
        "exceptionRaised": "no",
        "menuInitiation": "n/a",
        "authorizeApi": "6097",
        "rekeyValidated": "yes",
        "initializeApi": "6037",
        "confirmApi": "100030",
        "confirmRoute": "create"
      },
      "label": "6097 · Approve｜最終核准",
      "scope": "6097 · BOA_UTLC_SRVC_PRCSS_003_v2 · v2 · 保存 BPMN 選定分支；非 runtime trace"
    },
    {
      "id": "v2-approve-yes--100000-6038-put",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "yes",
        "exceptionRaised": "no",
        "menuInitiation": "n/a",
        "authorizeApi": "6097",
        "rekeyValidated": "yes",
        "initializeApi": "100000",
        "confirmApi": "6038",
        "confirmRoute": "put"
      },
      "label": "6097 · Approve｜最終核准",
      "scope": "6097 · BOA_UTLC_SRVC_PRCSS_003_v2 · v2 · 保存 BPMN 選定分支；非 runtime trace"
    },
    {
      "id": "v2-approve-yes--100000-6038-create",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "yes",
        "exceptionRaised": "no",
        "menuInitiation": "n/a",
        "authorizeApi": "6097",
        "rekeyValidated": "yes",
        "initializeApi": "100000",
        "confirmApi": "6038",
        "confirmRoute": "create"
      },
      "label": "6097 · Approve｜最終核准",
      "scope": "6097 · BOA_UTLC_SRVC_PRCSS_003_v2 · v2 · 保存 BPMN 選定分支；非 runtime trace"
    },
    {
      "id": "v2-approve-yes--100000-100030-create",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "yes",
        "exceptionRaised": "no",
        "menuInitiation": "n/a",
        "authorizeApi": "6097",
        "rekeyValidated": "yes",
        "initializeApi": "100000",
        "confirmApi": "100030",
        "confirmRoute": "create"
      },
      "label": "6097 · Approve｜最終核准",
      "scope": "6097 · BOA_UTLC_SRVC_PRCSS_003_v2 · v2 · 保存 BPMN 選定分支；非 runtime trace"
    },
    {
      "id": "v2-approve-exception",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "yes",
        "exceptionRaised": "yes",
        "menuInitiation": "n/a",
        "authorizeApi": "6097",
        "rekeyValidated": "yes",
        "initializeApi": "6037",
        "confirmApi": "6038",
        "confirmRoute": "put"
      },
      "label": "6097 · Approve｜業務例外",
      "scope": "6097 · BOA_UTLC_SRVC_PRCSS_003_v2 · v2 · 保存 BPMN 選定分支；非 runtime trace"
    },
    {
      "id": "v2-approve-exception--6037-6038-create",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "yes",
        "exceptionRaised": "yes",
        "menuInitiation": "n/a",
        "authorizeApi": "6097",
        "rekeyValidated": "yes",
        "initializeApi": "6037",
        "confirmApi": "6038",
        "confirmRoute": "create"
      },
      "label": "6097 · Approve｜業務例外",
      "scope": "6097 · BOA_UTLC_SRVC_PRCSS_003_v2 · v2 · 保存 BPMN 選定分支；非 runtime trace"
    },
    {
      "id": "v2-approve-exception--6037-100030-create",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "yes",
        "exceptionRaised": "yes",
        "menuInitiation": "n/a",
        "authorizeApi": "6097",
        "rekeyValidated": "yes",
        "initializeApi": "6037",
        "confirmApi": "100030",
        "confirmRoute": "create"
      },
      "label": "6097 · Approve｜業務例外",
      "scope": "6097 · BOA_UTLC_SRVC_PRCSS_003_v2 · v2 · 保存 BPMN 選定分支；非 runtime trace"
    },
    {
      "id": "v2-approve-exception--100000-6038-put",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "yes",
        "exceptionRaised": "yes",
        "menuInitiation": "n/a",
        "authorizeApi": "6097",
        "rekeyValidated": "yes",
        "initializeApi": "100000",
        "confirmApi": "6038",
        "confirmRoute": "put"
      },
      "label": "6097 · Approve｜業務例外",
      "scope": "6097 · BOA_UTLC_SRVC_PRCSS_003_v2 · v2 · 保存 BPMN 選定分支；非 runtime trace"
    },
    {
      "id": "v2-approve-exception--100000-6038-create",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "yes",
        "exceptionRaised": "yes",
        "menuInitiation": "n/a",
        "authorizeApi": "6097",
        "rekeyValidated": "yes",
        "initializeApi": "100000",
        "confirmApi": "6038",
        "confirmRoute": "create"
      },
      "label": "6097 · Approve｜業務例外",
      "scope": "6097 · BOA_UTLC_SRVC_PRCSS_003_v2 · v2 · 保存 BPMN 選定分支；非 runtime trace"
    },
    {
      "id": "v2-approve-exception--100000-100030-create",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "yes",
        "exceptionRaised": "yes",
        "menuInitiation": "n/a",
        "authorizeApi": "6097",
        "rekeyValidated": "yes",
        "initializeApi": "100000",
        "confirmApi": "100030",
        "confirmRoute": "create"
      },
      "label": "6097 · Approve｜業務例外",
      "scope": "6097 · BOA_UTLC_SRVC_PRCSS_003_v2 · v2 · 保存 BPMN 選定分支；非 runtime trace"
    },
    {
      "id": "v2-approve-exception-unknown",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "yes",
        "exceptionRaised": "unknown",
        "menuInitiation": "n/a",
        "authorizeApi": "6097",
        "rekeyValidated": "yes",
        "initializeApi": "6037",
        "confirmApi": "6038",
        "confirmRoute": "put"
      },
      "label": "6097 · Approve｜例外結果待查",
      "scope": "6097 · BOA_UTLC_SRVC_PRCSS_003_v2 · v2 · 保存 BPMN 選定分支；非 runtime trace"
    },
    {
      "id": "v2-approve-exception-unknown--6037-6038-create",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "yes",
        "exceptionRaised": "unknown",
        "menuInitiation": "n/a",
        "authorizeApi": "6097",
        "rekeyValidated": "yes",
        "initializeApi": "6037",
        "confirmApi": "6038",
        "confirmRoute": "create"
      },
      "label": "6097 · Approve｜例外結果待查",
      "scope": "6097 · BOA_UTLC_SRVC_PRCSS_003_v2 · v2 · 保存 BPMN 選定分支；非 runtime trace"
    },
    {
      "id": "v2-approve-exception-unknown--6037-100030-create",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "yes",
        "exceptionRaised": "unknown",
        "menuInitiation": "n/a",
        "authorizeApi": "6097",
        "rekeyValidated": "yes",
        "initializeApi": "6037",
        "confirmApi": "100030",
        "confirmRoute": "create"
      },
      "label": "6097 · Approve｜例外結果待查",
      "scope": "6097 · BOA_UTLC_SRVC_PRCSS_003_v2 · v2 · 保存 BPMN 選定分支；非 runtime trace"
    },
    {
      "id": "v2-approve-exception-unknown--100000-6038-put",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "yes",
        "exceptionRaised": "unknown",
        "menuInitiation": "n/a",
        "authorizeApi": "6097",
        "rekeyValidated": "yes",
        "initializeApi": "100000",
        "confirmApi": "6038",
        "confirmRoute": "put"
      },
      "label": "6097 · Approve｜例外結果待查",
      "scope": "6097 · BOA_UTLC_SRVC_PRCSS_003_v2 · v2 · 保存 BPMN 選定分支；非 runtime trace"
    },
    {
      "id": "v2-approve-exception-unknown--100000-6038-create",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "yes",
        "exceptionRaised": "unknown",
        "menuInitiation": "n/a",
        "authorizeApi": "6097",
        "rekeyValidated": "yes",
        "initializeApi": "100000",
        "confirmApi": "6038",
        "confirmRoute": "create"
      },
      "label": "6097 · Approve｜例外結果待查",
      "scope": "6097 · BOA_UTLC_SRVC_PRCSS_003_v2 · v2 · 保存 BPMN 選定分支；非 runtime trace"
    },
    {
      "id": "v2-approve-exception-unknown--100000-100030-create",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "yes",
        "exceptionRaised": "unknown",
        "menuInitiation": "n/a",
        "authorizeApi": "6097",
        "rekeyValidated": "yes",
        "initializeApi": "100000",
        "confirmApi": "100030",
        "confirmRoute": "create"
      },
      "label": "6097 · Approve｜例外結果待查",
      "scope": "6097 · BOA_UTLC_SRVC_PRCSS_003_v2 · v2 · 保存 BPMN 選定分支；非 runtime trace"
    },
    {
      "id": "v2-approve-no",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "no",
        "exceptionRaised": "n/a",
        "menuInitiation": "n/a",
        "authorizeApi": "6097",
        "rekeyValidated": "yes",
        "initializeApi": "6037",
        "confirmApi": "6038",
        "confirmRoute": "put"
      },
      "label": "6097 · Approve｜尚未滿足",
      "scope": "6097 · BOA_UTLC_SRVC_PRCSS_003_v2 · v2 · 保存 BPMN 選定分支；非 runtime trace"
    },
    {
      "id": "v2-approve-no--6037-6038-create",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "no",
        "exceptionRaised": "n/a",
        "menuInitiation": "n/a",
        "authorizeApi": "6097",
        "rekeyValidated": "yes",
        "initializeApi": "6037",
        "confirmApi": "6038",
        "confirmRoute": "create"
      },
      "label": "6097 · Approve｜尚未滿足",
      "scope": "6097 · BOA_UTLC_SRVC_PRCSS_003_v2 · v2 · 保存 BPMN 選定分支；非 runtime trace"
    },
    {
      "id": "v2-approve-no--6037-100030-create",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "no",
        "exceptionRaised": "n/a",
        "menuInitiation": "n/a",
        "authorizeApi": "6097",
        "rekeyValidated": "yes",
        "initializeApi": "6037",
        "confirmApi": "100030",
        "confirmRoute": "create"
      },
      "label": "6097 · Approve｜尚未滿足",
      "scope": "6097 · BOA_UTLC_SRVC_PRCSS_003_v2 · v2 · 保存 BPMN 選定分支；非 runtime trace"
    },
    {
      "id": "v2-approve-no--100000-6038-put",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "no",
        "exceptionRaised": "n/a",
        "menuInitiation": "n/a",
        "authorizeApi": "6097",
        "rekeyValidated": "yes",
        "initializeApi": "100000",
        "confirmApi": "6038",
        "confirmRoute": "put"
      },
      "label": "6097 · Approve｜尚未滿足",
      "scope": "6097 · BOA_UTLC_SRVC_PRCSS_003_v2 · v2 · 保存 BPMN 選定分支；非 runtime trace"
    },
    {
      "id": "v2-approve-no--100000-6038-create",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "no",
        "exceptionRaised": "n/a",
        "menuInitiation": "n/a",
        "authorizeApi": "6097",
        "rekeyValidated": "yes",
        "initializeApi": "100000",
        "confirmApi": "6038",
        "confirmRoute": "create"
      },
      "label": "6097 · Approve｜尚未滿足",
      "scope": "6097 · BOA_UTLC_SRVC_PRCSS_003_v2 · v2 · 保存 BPMN 選定分支；非 runtime trace"
    },
    {
      "id": "v2-approve-no--100000-100030-create",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "no",
        "exceptionRaised": "n/a",
        "menuInitiation": "n/a",
        "authorizeApi": "6097",
        "rekeyValidated": "yes",
        "initializeApi": "100000",
        "confirmApi": "100030",
        "confirmRoute": "create"
      },
      "label": "6097 · Approve｜尚未滿足",
      "scope": "6097 · BOA_UTLC_SRVC_PRCSS_003_v2 · v2 · 保存 BPMN 選定分支；非 runtime trace"
    },
    {
      "id": "v2-approve-unknown",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "unknown",
        "exceptionRaised": "n/a",
        "menuInitiation": "n/a",
        "authorizeApi": "6097",
        "rekeyValidated": "yes",
        "initializeApi": "6037",
        "confirmApi": "6038",
        "confirmRoute": "put"
      },
      "label": "6097 · Approve｜結果待查",
      "scope": "6097 · BOA_UTLC_SRVC_PRCSS_003_v2 · v2 · 保存 BPMN 選定分支；非 runtime trace"
    },
    {
      "id": "v2-approve-unknown--6037-6038-create",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "unknown",
        "exceptionRaised": "n/a",
        "menuInitiation": "n/a",
        "authorizeApi": "6097",
        "rekeyValidated": "yes",
        "initializeApi": "6037",
        "confirmApi": "6038",
        "confirmRoute": "create"
      },
      "label": "6097 · Approve｜結果待查",
      "scope": "6097 · BOA_UTLC_SRVC_PRCSS_003_v2 · v2 · 保存 BPMN 選定分支；非 runtime trace"
    },
    {
      "id": "v2-approve-unknown--6037-100030-create",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "unknown",
        "exceptionRaised": "n/a",
        "menuInitiation": "n/a",
        "authorizeApi": "6097",
        "rekeyValidated": "yes",
        "initializeApi": "6037",
        "confirmApi": "100030",
        "confirmRoute": "create"
      },
      "label": "6097 · Approve｜結果待查",
      "scope": "6097 · BOA_UTLC_SRVC_PRCSS_003_v2 · v2 · 保存 BPMN 選定分支；非 runtime trace"
    },
    {
      "id": "v2-approve-unknown--100000-6038-put",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "unknown",
        "exceptionRaised": "n/a",
        "menuInitiation": "n/a",
        "authorizeApi": "6097",
        "rekeyValidated": "yes",
        "initializeApi": "100000",
        "confirmApi": "6038",
        "confirmRoute": "put"
      },
      "label": "6097 · Approve｜結果待查",
      "scope": "6097 · BOA_UTLC_SRVC_PRCSS_003_v2 · v2 · 保存 BPMN 選定分支；非 runtime trace"
    },
    {
      "id": "v2-approve-unknown--100000-6038-create",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "unknown",
        "exceptionRaised": "n/a",
        "menuInitiation": "n/a",
        "authorizeApi": "6097",
        "rekeyValidated": "yes",
        "initializeApi": "100000",
        "confirmApi": "6038",
        "confirmRoute": "create"
      },
      "label": "6097 · Approve｜結果待查",
      "scope": "6097 · BOA_UTLC_SRVC_PRCSS_003_v2 · v2 · 保存 BPMN 選定分支；非 runtime trace"
    },
    {
      "id": "v2-approve-unknown--100000-100030-create",
      "values": {
        "authorizerAction": "approve",
        "approvalCompleted": "unknown",
        "exceptionRaised": "n/a",
        "menuInitiation": "n/a",
        "authorizeApi": "6097",
        "rekeyValidated": "yes",
        "initializeApi": "100000",
        "confirmApi": "100030",
        "confirmRoute": "create"
      },
      "label": "6097 · Approve｜結果待查",
      "scope": "6097 · BOA_UTLC_SRVC_PRCSS_003_v2 · v2 · 保存 BPMN 選定分支；非 runtime trace"
    },
    {
      "id": "v2-sendback",
      "values": {
        "authorizerAction": "sendBack",
        "approvalCompleted": "n/a",
        "exceptionRaised": "n/a",
        "menuInitiation": "n/a",
        "authorizeApi": "6097",
        "rekeyValidated": "yes",
        "initializeApi": "6037",
        "confirmApi": "6038",
        "confirmRoute": "put"
      },
      "label": "6097 · Send Back｜V2 Navigate",
      "scope": "6097 · BOA_UTLC_SRVC_PRCSS_003_v2 · v2 · Navigate V2 下游未核驗"
    },
    {
      "id": "v2-sendback--6037-6038-create",
      "values": {
        "authorizerAction": "sendBack",
        "approvalCompleted": "n/a",
        "exceptionRaised": "n/a",
        "menuInitiation": "n/a",
        "authorizeApi": "6097",
        "rekeyValidated": "yes",
        "initializeApi": "6037",
        "confirmApi": "6038",
        "confirmRoute": "create"
      },
      "label": "6097 · Send Back｜V2 Navigate",
      "scope": "6097 · BOA_UTLC_SRVC_PRCSS_003_v2 · v2 · Navigate V2 下游未核驗"
    },
    {
      "id": "v2-sendback--6037-100030-create",
      "values": {
        "authorizerAction": "sendBack",
        "approvalCompleted": "n/a",
        "exceptionRaised": "n/a",
        "menuInitiation": "n/a",
        "authorizeApi": "6097",
        "rekeyValidated": "yes",
        "initializeApi": "6037",
        "confirmApi": "100030",
        "confirmRoute": "create"
      },
      "label": "6097 · Send Back｜V2 Navigate",
      "scope": "6097 · BOA_UTLC_SRVC_PRCSS_003_v2 · v2 · Navigate V2 下游未核驗"
    },
    {
      "id": "v2-sendback--100000-6038-put",
      "values": {
        "authorizerAction": "sendBack",
        "approvalCompleted": "n/a",
        "exceptionRaised": "n/a",
        "menuInitiation": "n/a",
        "authorizeApi": "6097",
        "rekeyValidated": "yes",
        "initializeApi": "100000",
        "confirmApi": "6038",
        "confirmRoute": "put"
      },
      "label": "6097 · Send Back｜V2 Navigate",
      "scope": "6097 · BOA_UTLC_SRVC_PRCSS_003_v2 · v2 · Navigate V2 下游未核驗"
    },
    {
      "id": "v2-sendback--100000-6038-create",
      "values": {
        "authorizerAction": "sendBack",
        "approvalCompleted": "n/a",
        "exceptionRaised": "n/a",
        "menuInitiation": "n/a",
        "authorizeApi": "6097",
        "rekeyValidated": "yes",
        "initializeApi": "100000",
        "confirmApi": "6038",
        "confirmRoute": "create"
      },
      "label": "6097 · Send Back｜V2 Navigate",
      "scope": "6097 · BOA_UTLC_SRVC_PRCSS_003_v2 · v2 · Navigate V2 下游未核驗"
    },
    {
      "id": "v2-sendback--100000-100030-create",
      "values": {
        "authorizerAction": "sendBack",
        "approvalCompleted": "n/a",
        "exceptionRaised": "n/a",
        "menuInitiation": "n/a",
        "authorizeApi": "6097",
        "rekeyValidated": "yes",
        "initializeApi": "100000",
        "confirmApi": "100030",
        "confirmRoute": "create"
      },
      "label": "6097 · Send Back｜V2 Navigate",
      "scope": "6097 · BOA_UTLC_SRVC_PRCSS_003_v2 · v2 · Navigate V2 下游未核驗"
    },
    {
      "id": "v2-reject",
      "values": {
        "authorizerAction": "reject",
        "approvalCompleted": "n/a",
        "exceptionRaised": "n/a",
        "menuInitiation": "n/a",
        "authorizeApi": "6097",
        "rekeyValidated": "yes",
        "initializeApi": "6037",
        "confirmApi": "6038",
        "confirmRoute": "put"
      },
      "label": "6097 · Reject｜拒絕",
      "scope": "6097 · BOA_UTLC_SRVC_PRCSS_003_v2 · v2 · 保存 BPMN 選定分支；非 runtime trace"
    },
    {
      "id": "v2-reject--6037-6038-create",
      "values": {
        "authorizerAction": "reject",
        "approvalCompleted": "n/a",
        "exceptionRaised": "n/a",
        "menuInitiation": "n/a",
        "authorizeApi": "6097",
        "rekeyValidated": "yes",
        "initializeApi": "6037",
        "confirmApi": "6038",
        "confirmRoute": "create"
      },
      "label": "6097 · Reject｜拒絕",
      "scope": "6097 · BOA_UTLC_SRVC_PRCSS_003_v2 · v2 · 保存 BPMN 選定分支；非 runtime trace"
    },
    {
      "id": "v2-reject--6037-100030-create",
      "values": {
        "authorizerAction": "reject",
        "approvalCompleted": "n/a",
        "exceptionRaised": "n/a",
        "menuInitiation": "n/a",
        "authorizeApi": "6097",
        "rekeyValidated": "yes",
        "initializeApi": "6037",
        "confirmApi": "100030",
        "confirmRoute": "create"
      },
      "label": "6097 · Reject｜拒絕",
      "scope": "6097 · BOA_UTLC_SRVC_PRCSS_003_v2 · v2 · 保存 BPMN 選定分支；非 runtime trace"
    },
    {
      "id": "v2-reject--100000-6038-put",
      "values": {
        "authorizerAction": "reject",
        "approvalCompleted": "n/a",
        "exceptionRaised": "n/a",
        "menuInitiation": "n/a",
        "authorizeApi": "6097",
        "rekeyValidated": "yes",
        "initializeApi": "100000",
        "confirmApi": "6038",
        "confirmRoute": "put"
      },
      "label": "6097 · Reject｜拒絕",
      "scope": "6097 · BOA_UTLC_SRVC_PRCSS_003_v2 · v2 · 保存 BPMN 選定分支；非 runtime trace"
    },
    {
      "id": "v2-reject--100000-6038-create",
      "values": {
        "authorizerAction": "reject",
        "approvalCompleted": "n/a",
        "exceptionRaised": "n/a",
        "menuInitiation": "n/a",
        "authorizeApi": "6097",
        "rekeyValidated": "yes",
        "initializeApi": "100000",
        "confirmApi": "6038",
        "confirmRoute": "create"
      },
      "label": "6097 · Reject｜拒絕",
      "scope": "6097 · BOA_UTLC_SRVC_PRCSS_003_v2 · v2 · 保存 BPMN 選定分支；非 runtime trace"
    },
    {
      "id": "v2-reject--100000-100030-create",
      "values": {
        "authorizerAction": "reject",
        "approvalCompleted": "n/a",
        "exceptionRaised": "n/a",
        "menuInitiation": "n/a",
        "authorizeApi": "6097",
        "rekeyValidated": "yes",
        "initializeApi": "100000",
        "confirmApi": "100030",
        "confirmRoute": "create"
      },
      "label": "6097 · Reject｜拒絕",
      "scope": "6097 · BOA_UTLC_SRVC_PRCSS_003_v2 · v2 · 保存 BPMN 選定分支；非 runtime trace"
    },
    {
      "id": "rekey-no-6039",
      "values": {
        "authorizeApi": "6039",
        "rekeyValidated": "no",
        "authorizerAction": "n/a",
        "approvalCompleted": "n/a",
        "exceptionRaised": "n/a",
        "menuInitiation": "n/a",
        "initializeApi": "6037",
        "confirmApi": "6038",
        "confirmRoute": "put"
      },
      "label": "6039 · Rekey 未通過",
      "scope": "rekeyValidated=no → BFF End；未執行 authorizerAction"
    },
    {
      "id": "rekey-no-6039--6037-6038-create",
      "values": {
        "authorizeApi": "6039",
        "rekeyValidated": "no",
        "authorizerAction": "n/a",
        "approvalCompleted": "n/a",
        "exceptionRaised": "n/a",
        "menuInitiation": "n/a",
        "initializeApi": "6037",
        "confirmApi": "6038",
        "confirmRoute": "create"
      },
      "label": "6039 · Rekey 未通過",
      "scope": "rekeyValidated=no → BFF End；未執行 authorizerAction"
    },
    {
      "id": "rekey-no-6039--6037-100030-create",
      "values": {
        "authorizeApi": "6039",
        "rekeyValidated": "no",
        "authorizerAction": "n/a",
        "approvalCompleted": "n/a",
        "exceptionRaised": "n/a",
        "menuInitiation": "n/a",
        "initializeApi": "6037",
        "confirmApi": "100030",
        "confirmRoute": "create"
      },
      "label": "6039 · Rekey 未通過",
      "scope": "rekeyValidated=no → BFF End；未執行 authorizerAction"
    },
    {
      "id": "rekey-no-6039--100000-6038-put",
      "values": {
        "authorizeApi": "6039",
        "rekeyValidated": "no",
        "authorizerAction": "n/a",
        "approvalCompleted": "n/a",
        "exceptionRaised": "n/a",
        "menuInitiation": "n/a",
        "initializeApi": "100000",
        "confirmApi": "6038",
        "confirmRoute": "put"
      },
      "label": "6039 · Rekey 未通過",
      "scope": "rekeyValidated=no → BFF End；未執行 authorizerAction"
    },
    {
      "id": "rekey-no-6039--100000-6038-create",
      "values": {
        "authorizeApi": "6039",
        "rekeyValidated": "no",
        "authorizerAction": "n/a",
        "approvalCompleted": "n/a",
        "exceptionRaised": "n/a",
        "menuInitiation": "n/a",
        "initializeApi": "100000",
        "confirmApi": "6038",
        "confirmRoute": "create"
      },
      "label": "6039 · Rekey 未通過",
      "scope": "rekeyValidated=no → BFF End；未執行 authorizerAction"
    },
    {
      "id": "rekey-no-6039--100000-100030-create",
      "values": {
        "authorizeApi": "6039",
        "rekeyValidated": "no",
        "authorizerAction": "n/a",
        "approvalCompleted": "n/a",
        "exceptionRaised": "n/a",
        "menuInitiation": "n/a",
        "initializeApi": "100000",
        "confirmApi": "100030",
        "confirmRoute": "create"
      },
      "label": "6039 · Rekey 未通過",
      "scope": "rekeyValidated=no → BFF End；未執行 authorizerAction"
    },
    {
      "id": "rekey-no-6097",
      "values": {
        "authorizeApi": "6097",
        "rekeyValidated": "no",
        "authorizerAction": "n/a",
        "approvalCompleted": "n/a",
        "exceptionRaised": "n/a",
        "menuInitiation": "n/a",
        "initializeApi": "6037",
        "confirmApi": "6038",
        "confirmRoute": "put"
      },
      "label": "6097 · Rekey 未通過",
      "scope": "rekeyValidated=no → BFF End；未執行 authorizerAction"
    },
    {
      "id": "rekey-no-6097--6037-6038-create",
      "values": {
        "authorizeApi": "6097",
        "rekeyValidated": "no",
        "authorizerAction": "n/a",
        "approvalCompleted": "n/a",
        "exceptionRaised": "n/a",
        "menuInitiation": "n/a",
        "initializeApi": "6037",
        "confirmApi": "6038",
        "confirmRoute": "create"
      },
      "label": "6097 · Rekey 未通過",
      "scope": "rekeyValidated=no → BFF End；未執行 authorizerAction"
    },
    {
      "id": "rekey-no-6097--6037-100030-create",
      "values": {
        "authorizeApi": "6097",
        "rekeyValidated": "no",
        "authorizerAction": "n/a",
        "approvalCompleted": "n/a",
        "exceptionRaised": "n/a",
        "menuInitiation": "n/a",
        "initializeApi": "6037",
        "confirmApi": "100030",
        "confirmRoute": "create"
      },
      "label": "6097 · Rekey 未通過",
      "scope": "rekeyValidated=no → BFF End；未執行 authorizerAction"
    },
    {
      "id": "rekey-no-6097--100000-6038-put",
      "values": {
        "authorizeApi": "6097",
        "rekeyValidated": "no",
        "authorizerAction": "n/a",
        "approvalCompleted": "n/a",
        "exceptionRaised": "n/a",
        "menuInitiation": "n/a",
        "initializeApi": "100000",
        "confirmApi": "6038",
        "confirmRoute": "put"
      },
      "label": "6097 · Rekey 未通過",
      "scope": "rekeyValidated=no → BFF End；未執行 authorizerAction"
    },
    {
      "id": "rekey-no-6097--100000-6038-create",
      "values": {
        "authorizeApi": "6097",
        "rekeyValidated": "no",
        "authorizerAction": "n/a",
        "approvalCompleted": "n/a",
        "exceptionRaised": "n/a",
        "menuInitiation": "n/a",
        "initializeApi": "100000",
        "confirmApi": "6038",
        "confirmRoute": "create"
      },
      "label": "6097 · Rekey 未通過",
      "scope": "rekeyValidated=no → BFF End；未執行 authorizerAction"
    },
    {
      "id": "rekey-no-6097--100000-100030-create",
      "values": {
        "authorizeApi": "6097",
        "rekeyValidated": "no",
        "authorizerAction": "n/a",
        "approvalCompleted": "n/a",
        "exceptionRaised": "n/a",
        "menuInitiation": "n/a",
        "initializeApi": "100000",
        "confirmApi": "100030",
        "confirmRoute": "create"
      },
      "label": "6097 · Rekey 未通過",
      "scope": "rekeyValidated=no → BFF End；未執行 authorizerAction"
    }
  ],
  "sharedServices": {
    "boa-auth-001": {
      "node": "sharedAuth001",
      "details": [
        "sharedAuth001Route",
        "sharedAuth001Process",
        "sharedAuth001Policy"
      ],
      "callerNodes": [
        "initNeed",
        "need"
      ],
      "summary": "判斷核決需求"
    },
    "boa-auth-002": {
      "node": "sharedAuth002",
      "details": [
        "sharedAuth002Route",
        "sharedAuth002Process"
      ],
      "callerNodes": [
        "bff"
      ],
      "summary": "建立 Authorization Queue"
    },
    "boa-ej-001": {
      "node": "sharedEj001",
      "details": [
        "sharedEj001Request",
        "sharedEj001Route",
        "sharedEj001Response"
      ],
      "callerNodes": [
        "confirmFetch",
        "approveFetch",
        "authV2Fetch"
      ],
      "summary": "讀取 EJ 交易資料"
    },
    "boa-ej-006": {
      "node": "sharedEj006",
      "details": [
        "sharedEj006Java"
      ],
      "callerNodes": [
        "initPrepare",
        "confirmPrepare",
        "approvePrepare",
        "authV2Prepare"
      ],
      "summary": "準備交易明細模型 · BFF Java"
    },
    "boa-bpm-008": {
      "node": "sharedBpm008",
      "details": [
        "sharedBpm008Route",
        "sharedBpm008Tasks",
        "sharedBpm008Complete"
      ],
      "callerNodes": [
        "initNavigate",
        "navigate",
        "sendBackNavigate"
      ],
      "summary": "Navigate · 推進 User BPM"
    },
    "boa-bpm-009": {
      "node": "sharedBpm009",
      "details": [
        "sharedBpm009Route",
        "sharedBpm009Form",
        "sharedBpm009EJ"
      ],
      "callerNodes": [
        "approveSave",
        "saveConfirmSave"
      ],
      "summary": "Save · 保存表單及 EJ"
    }
  }
});
