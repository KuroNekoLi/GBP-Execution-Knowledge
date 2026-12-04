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
    "source": "KB31 §3；KB26 §5；insertIntoAuthDetails offset 24–244；v12 P03–04、P07",
    "extra": "<div class=\"policy-diagram\" role=\"img\" aria-label=\"教學資料流示意；不是固定 SQL／Java 執行序列。\"><div class=\"policy-stage\"><strong>交易條件</strong><span>TXN-001 · TWD 30,000</span></div><span class=\"policy-arrow\" aria-hidden=\"true\">↓</span><div class=\"policy-stage\"><strong>Slab 適用條件</strong><span>選擇 Matrix 1001</span></div><span class=\"policy-arrow\" aria-hidden=\"true\">↓</span><div class=\"policy-stage\"><strong>Matrix 核決規則</strong><span>Path 1 · Stage 1 · Level 2 · 1 人</span></div><span class=\"policy-arrow\" aria-hidden=\"true\">↓</span><div class=\"policy-stage\"><strong>回傳初始核決要求</strong><span>交給 BAR 整理並建立 Queue</span></div></div><p class=\"muted\">教學資料流示意；不是固定 SQL／Java 執行序列。</p>",
    "kind": "既有靜態研究",
    "execution": {
      "layer": "bar",
      "effects": [],
      "basis": "此處標示 BAR Tasklet 發起查詢的位置。UMS 的本機或遠端分派須依部署確認。"
    },
    "examples": [
      {
        "title": "查詢前後的責任分界",
        "columns": [
          "階段",
          "得到什麼",
          "還沒有什麼"
        ],
        "rows": [
          [
            "查詢前",
            "交易條件",
            "初始核決要求"
          ],
          [
            "查詢後",
            "Matrix／Path／Stage／Level／Count",
            "Queue ID、Detail ID"
          ],
          [
            "BAR 保存後",
            "本交易的核決工作",
            "不代表 User Task 已推進"
          ]
        ],
        "note": "同一教學交易，成功路徑；實際部署的 UMS 分派仍未驗。"
      }
    ]
  },
  "dispatch": {
    "tech": "UmsService / getInitialAuthorizers()",
    "inp": "",
    "out": "",
    "note": "已定位兩種可能實作路徑；以下是政策求值的概念分解，不宣稱每次執行固定 SQL 順序或刷新快取。",
    "source": "KB26 §5；KB31 §3",
    "extra": "",
    "kind": "既有靜態研究",
    "system": "shared"
  },
  "slab": {
    "tech": "PRD_TXN_AUTH_SLAB_DEFN",
    "inp": "金額、幣別、交易碼及上下文",
    "out": "Matrix 參照",
    "note": "",
    "source": "v7 P05；KB31 §3；v12 P03、P07",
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
    "kind": "既有靜態研究與教學示例",
    "system": "oracle"
  },
  "matrix": {
    "tech": "PRD_TXN_AUTH_MATRIX",
    "inp": "適用 Matrix",
    "out": "初始核決條件",
    "note": "概念模型，不是實體 ERD；Level 與 Count 不相等。Stage 所需人數及 Level 所需人數是不同配置概念，本單 Checker 案例皆為 1。",
    "source": "v7 P05–P07；KB31 §3；v12 P03–04",
    "extra": "<div class=\"policy-diagram\" role=\"img\" aria-label=\"TXN-001 的假設政策；巢狀概念關係，不是額外的執行步驟。\"><div class=\"policy-stage\"><strong>Matrix 1001</strong><span>核決政策</span></div><span class=\"policy-arrow\" aria-hidden=\"true\">↓</span><div class=\"policy-stage\"><strong>Path 1</strong><span>核決路徑</span></div><span class=\"policy-arrow\" aria-hidden=\"true\">↓</span><div class=\"policy-stage\"><strong>Stage 1</strong><span>核決階段</span></div><span class=\"policy-arrow\" aria-hidden=\"true\">↓</span><div class=\"policy-stage\"><strong>Level 2 ／ Count 1</strong><span>資格／要求人數</span></div></div><p class=\"muted\">TXN-001 的假設政策；巢狀概念關係，不是額外的執行步驟。</p>",
    "kind": "既有靜態研究與教學示例",
    "examples": [
      {
        "title": "規則如何對應候選人",
        "columns": [
          "角色",
          "案例條件",
          "本例資格"
        ],
        "rows": [
          [
            "Maker A",
            "原交易建立者",
            "排除"
          ],
          [
            "Checker B",
            "Level 2",
            "符合"
          ],
          [
            "Checker C",
            "Level 1",
            "不符合"
          ],
          [
            "Checker D",
            "Level 2",
            "符合"
          ]
        ],
        "note": "假設精確 Level 比對、不可自核，其他條件符合。B 或 D 一人即可滿足人數要求；此例不證明 Claim／Approve API 的完整防護。"
      }
    ],
    "system": "oracle"
  },
  "response": {
    "tech": "nextApproversList / stageInfoMap",
    "inp": "",
    "out": "供 Tasklet 使用的核決要求",
    "note": "示意 DTO 結構，非完整 API 契約；version 為教學值。",
    "source": "KB31 §3；KB26 §5；v12 P07–09",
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
