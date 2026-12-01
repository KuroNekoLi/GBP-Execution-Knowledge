registerData("evidence/requirements", {
  "request": {
    "tech": "ApproverRequestMessage",
    "inp": "",
    "out": "ApproverRequestMessage",
    "note": "",
    "source": "KB31 §3；offset 24–244",
    "extra": "<pre>{\n  txnCode: \"530210\",\n  amount: 30000,\n  currency: \"TWD\",\n  channel: \"Branch（示意）\",\n  hostId: 4,\n  unit: \"U01\",\n  stage: 1\n}</pre><p class=\"muted\">欄位概念示意，不是完整 API 契約。</p>",
    "kind": "既有靜態研究與教學示例",
    "execution": {
      "layer": "bar",
      "effects": [],
      "basis": "這一步位於 BAR 的 process_BAR_011 或其 AUTHWF2010 內。持久化動作標在實際保存的子步驟。"
    }
  },
  "ums": {
    "tech": "fetchInitAuthorizersFromAuthMatrix()",
    "inp": "交易條件 + 初始 Stage",
    "out": "Matrix ID / Version、初始核決要求",
    "note": "初始查詢由 Tasklet 呼叫。Admin REST 與本機路徑均已定位，但部署實際分支未驗；規則運算與資料結構以概念關係呈現。",
    "source": "KB31 §3；KB26 §5；insertIntoAuthDetails offset 24–244",
    "extra": "",
    "kind": "既有靜態研究",
    "execution": {
      "layer": "bar",
      "effects": [],
      "basis": "此處標示 BAR Tasklet 發起查詢的位置。UMS 的本機或遠端分派須依部署確認。"
    }
  },
  "dispatch": {
    "tech": "UmsService / getInitialAuthorizers()",
    "inp": "",
    "out": "",
    "note": "已定位兩種可能實作路徑；以下是政策求值的概念分解，不宣稱每次執行固定 SQL 順序或刷新快取。",
    "source": "KB26 §5；KB31 §3",
    "extra": "",
    "kind": "既有靜態研究"
  },
  "slab": {
    "tech": "PRD_TXN_AUTH_SLAB_DEFN",
    "inp": "金額、幣別、交易碼及上下文",
    "out": "Matrix 參照",
    "note": "",
    "source": "v7 P05；KB31 §3",
    "extra": "",
    "examples": [
      {
        "title": "教學 Slab 設定",
        "columns": [
          "區間（TWD）",
          "Matrix",
          "初始資格"
        ],
        "rows": [
          [
            "0 至未滿 50,000",
            "1001",
            "Path 1／Stage 1／Level 2／1 人"
          ],
          [
            "50,000 至 100,000",
            "1002",
            "Path 1／Stage 1／Level 3／1 人"
          ]
        ],
        "note": "超出範例區間表示未匹配示範 Slab。區間均為教學假設。"
      }
    ],
    "kind": "既有靜態研究與教學示例"
  },
  "matrix": {
    "tech": "PRD_TXN_AUTH_MATRIX",
    "inp": "適用 Matrix",
    "out": "初始核決條件",
    "note": "",
    "source": "v7 P05–P07；KB31 §3",
    "extra": "<table><tr><th>Matrix</th><th>Path</th><th>Stage</th><th>Level</th><th>人數</th></tr><tr><td>1001</td><td>1</td><td>1</td><td>2</td><td>1</td></tr><tr><td>1002</td><td>1</td><td>1</td><td>3</td><td>1</td></tr></table><p class=\"muted\">均為教學配置。</p>",
    "kind": "既有靜態研究與教學示例"
  },
  "response": {
    "tech": "nextApproversList / stageInfoMap",
    "inp": "",
    "out": "供 Tasklet 使用的核決要求",
    "note": "",
    "source": "KB31 §3；KB26 §5",
    "extra": "<pre>{\n  matrixId: 1001, matrixVersion: 0,\n  nextApproversList: [ { pathId: 1, stage: 1, level: 2 } ],\n  stageInfoMap: { \"path1-stage1\": { requiredApprovers: 1 } }\n}</pre><p class=\"muted\">教學結構，非完整實際 DTO。</p>",
    "kind": "既有靜態研究與教學示例"
  },
  "initialQuery": {
    "tech": "BB_0001 · UMS",
    "inp": "",
    "out": "初始核決要求",
    "note": "一般交易 BB_0001 的查詢階段。",
    "source": "KB31 §3；KB26 §5；insertIntoAuthDetails offset 24–244",
    "extra": "",
    "kind": "既有靜態研究",
    "execution": {
      "layer": "bar",
      "effects": [],
      "basis": "此階段位於 AUTHWF2010 的一般交易 Tasklet，涵蓋組成條件和發起查詢。"
    }
  }
});
