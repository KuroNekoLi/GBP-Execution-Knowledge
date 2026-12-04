registerData("evidence/references", {
  "confirm": {
    "tech": "BFF Confirm v186",
    "inp": "summary",
    "out": "需授權成功分支",
    "note": "選定需授權且 sendBackAction=yes 的 Confirm v186 摘要：AUTH001 → EJ020 → OPType 6 → AUTH002 → BPM008；後兩者可定位主圖及後續導航，不重複建立節點。",
    "source": "v7 P10；既有 Confirm v186 靜態證據；CodePilot GBP KB15 §23 · Maker Confirm v186",
    "extra": "",
    "kind": "既有靜態研究",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "這一格概括 Confirm v186 的 BFF 編排。展開後可逐步查看 BAR 呼叫。"
    }
  },
  "need": {
    "tech": "BOA_AUTH_001",
    "inp": "交易及核決需求",
    "out": "核決需求判定",
    "note": "",
    "source": "v7 P10；CodePilot GBP KB15 §23 · Maker Confirm v186",
    "extra": "",
    "kind": "既有靜態研究",
    "execution": {
      "layer": "call",
      "effects": [],
      "basis": "BFF 的 BOA_AUTH_001 呼叫 BAR /authorization/required 判斷核決需求。"
    }
  },
  "ej20": {
    "tech": "BOA_EJ_020",
    "inp": "",
    "out": "",
    "note": "",
    "source": "v7 P10；CodePilot GBP KB15 §23 · Maker Confirm v186",
    "extra": "",
    "kind": "既有靜態研究",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "此處能定位的是 Confirm v186 的編排節點。已知順序本身不足以確認此步寫入 EJ 或完成 Host 提交。"
    }
  },
  "put": {
    "tech": "OPType 6 / Put",
    "inp": "",
    "out": "",
    "note": "",
    "source": "v7 P10；CodePilot GBP KB15 §23 · Maker Confirm v186",
    "extra": "",
    "kind": "既有靜態研究",
    "execution": {
      "layer": "bff",
      "effects": [],
      "basis": "此處能定位的是 Confirm v186 的編排節點。已知順序本身不足以確認此步寫入 EJ 或完成 Host 提交。"
    }
  },
  "persist": {
    "tech": "Queue Master + Authorizer Detail",
    "inp": "Tasklet 組成的資料物件",
    "out": "Oracle 持久化資料（成功路徑）",
    "note": "資料結構延伸，不是主流程後的第二次保存。Oracle 資料列在主圖各自的保存節點下檢視。save 不等於 commit。",
    "source": "KB26 §5；KB31 §3；v12 P09–10",
    "extra": "",
    "kind": "既有靜態研究",
    "examples": [
      {
        "title": "同一筆交易的不同識別碼",
        "columns": [
          "機制",
          "TXN-001 教學識別",
          "責任"
        ],
        "rows": [
          [
            "EJ",
            "900001",
            "保存交易資料"
          ],
          [
            "Queue Master",
            "501",
            "識別核決工作與政策參照"
          ],
          [
            "Authorizer Detail",
            "701（關聯 Queue 501）",
            "保存核決要求及狀態"
          ],
          [
            "User BPM Task",
            "獨立引擎 Task ID",
            "保存流程位置"
          ]
        ],
        "note": "不以 Queue ID 直接等同 Task ID；以交易關聯與流程實例分別核對。"
      }
    ]
  },
  "join": {
    "tech": "三欄關聯 / Oracle SELECT",
    "inp": "",
    "out": "",
    "note": "建議對照方式，不代表所有 DAO 都使用三欄 JOIN。本次未重新執行 SQL。",
    "source": "KB31 §3；既有教材 SQL 範本",
    "extra": "<details><summary>展開唯讀 SQL</summary><pre>SELECT q.CHNL_TRANSACTION_ID, q.CHNL_SUB_TXN_ID,\n       q.QUEUE_ID, q.EXCEPTION_ID, q.MATRIX_ID,\n       q.MATRIX_VERSION_NO, q.MATRIX_PATH_ID,\n       d.AUTHRZ_QUEUE_ID, d.MATRIX_STAGE_ID,\n       d.AUTHORIZER_LEVEL, d.NO_OF_APPROVALS,\n       d.AUTHORIZER_ID, d.ACTION_VAL\nFROM BARGADEV20.HBC_TXN_AUTH_QUEUE_DTL q\nJOIN BARGADEV20.HBC_TXN_AUTH_QUEUE_AUTHRZ_DTL d\n  ON q.CHNL_TRANSACTION_ID = d.CHNL_TRANSACTION_ID\n AND q.CHNL_SUB_TXN_ID = d.CHNL_SUB_TXN_ID\n AND q.QUEUE_ID = d.QUEUE_ID\nWHERE q.CHNL_TRANSACTION_ID = 2144\nORDER BY q.QUEUE_ID, d.AUTHRZ_QUEUE_ID;</pre></details><details><summary>展開唯讀 SQL</summary><pre>SELECT QUEUE_ID, AUTHRZ_QUEUE_ID, REV, REVTYPE, ACTION_VAL\nFROM BARGADEV20.HBC_TXN_AUTH_QUEUE_AUTHRZ_DTL_AUD\nWHERE CHNL_TRANSACTION_ID = 2144\nORDER BY REV;</pre></details>",
    "examples": [
      {
        "title": "Master 與 Detail 跨輪關聯示意",
        "columns": [
          "對照方式",
          "結果"
        ],
        "rows": [
          [
            "Transaction ID + SubTxn ID + Queue ID",
            "2 列，0 筆跨輪錯配"
          ],
          [
            "只用 Transaction ID",
            "4 列，2 筆跨輪錯配"
          ]
        ],
        "note": "此為同一交易兩輪 Queue 的教學資料。"
      }
    ],
    "kind": "既有靜態研究與教學示例"
  },
  "navigate": {
    "tech": "BOA_BPM_008 · Navigate",
    "inp": "AUTH002 正常完成後的服務編排",
    "out": "summary → authorization（正常成功路徑）",
    "note": "Queue ID 並非 Task ID；中間狀態圖不代表獨立已 commit 的 Oracle 快照。 v146 正常需核決路徑：完成 summary Task 後由 authorizationRequired 決定進入 authorization，沿用同一 Instance；EJ 待核決與 Task 位置仍需獨立核對。",
    "source": "v7 P10、P14；既有 Confirm v186；CodePilot GBP KB15 §§13、22–23 · BAR 9.8.2.6 process_bar_018 / WFMSRV0022；v12 P10",
    "extra": "",
    "examples": [
      {
        "title": "核決工作與 User BPM 狀態示意",
        "columns": [
          "時點",
          "Authorization Queue",
          "User BPM Task"
        ],
        "rows": [
          [
            "送審前",
            "尚未建立",
            "summary"
          ],
          [
            "AUTH002 完成",
            "Queue 501 · Pending",
            "summary"
          ],
          [
            "BPM008 完成",
            "Queue 501 · Pending",
            "authorization"
          ]
        ],
        "note": "教學上的正常成功路徑；中間狀態非獨立提交快照。"
      }
    ],
    "kind": "既有靜態研究與教學示例",
    "execution": {
      "layer": "call",
      "effects": [
        "bpm-advance",
        "ej-write"
      ],
      "basis": "Confirm v186 需核決且成功時，BAR 完成 summary 工作並進入 authorization。所查 Navigate 配置接續更新 EJ；狀態值依輸入與分支決定。"
    }
  },
  "evidence": {
    "tech": "Transaction 2144",
    "inp": "",
    "out": "",
    "note": "2026-11-27 既有 DEV 研究快照，未重跑 Oracle；第三輪 Queue Approved、EJ Completed，但 Task / Process END_TIME_ 仍 NULL。未證 Host commit、skipBpm 或 BCF0152 根因。",
    "source": "KB30 4-Eye Recovery Runtime Supplement §3",
    "extra": "",
    "examples": [
      {
        "title": "DEV 2144 既有歷史快照",
        "columns": [
          "輪次",
          "Queue／Detail",
          "Audit REV",
          "ACTION_VAL",
          "authorization Task"
        ],
        "rows": [
          [
            "1",
            "1006／966",
            "1930 → 1931 → 1932",
            "3 → 7 → 6",
            "08:53:10.315 → 08:54:19.538"
          ],
          [
            "2",
            "1007／967",
            "1933 → 1934 → 1935",
            "3 → 7 → 6",
            "08:56:20.537 → 08:56:33.619"
          ],
          [
            "3",
            "1008／968",
            "1936 → 1937 → 1938",
            "3 → 7 → 1",
            "09:00:46.518 → NULL"
          ]
        ],
        "note": "2026-10-19 DB 顯示時間，時區未驗。前兩輪退回；第三輪 EJ Completed · Status 6，Task／Process 未記錄結束時間。"
      }
    ],
    "kind": "既有執行紀錄"
  }
});
