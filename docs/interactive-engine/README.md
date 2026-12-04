# V5 Interactive Execution Engine

本資料夾記錄 GBP 單一技術畫布的 V5.0–V5.9 開發。閱讀順序依 README 與編號文件。V5 是**本機教學模擬器**：它依正式資料定義走訪步驟與路由，但沒有呼叫 GBP 服務、Oracle 或 BPM Runtime。

## 交付狀態

- 已建立隔離 V5 worktree，包含基準時正式工作樹的全部 57 個髒狀態項目；來源目錄未更動。
- 保留自研 renderer 與 `flow.routes` DAG；無第三方 runtime 依賴。
- 加入 Start、Previous、Next、Step Into／Over／Out、播放／暫停、Call Stack、歷程、節點高亮與同畫布 Inspector。
- 已有引擎單元測試及瀏覽器回歸測試。實測結果見 [10_TEST_REPORT.md](10_TEST_REPORT.md)。
- Runtime I/O、狀態 Before/After 以及 producer 尚缺直接證據處明確顯示 UNKNOWN；不合成交易 payload。

## 架構決策

採研究 ADR 的 A 方案：既有原生畫布只負責呈現，`app/execution.js` 獨立讀取 `steps`、`when`、`detail` 及 `flow.routes.edges/gates`。不從 DOM 順序或座標推算執行；不引入 ELK、AntV 或 React Flow。研究基線及限制記錄於 [00_BASELINE.md](00_BASELINE.md) 與 [01_EXECUTION_ARCHITECTURE.md](01_EXECUTION_ARCHITECTURE.md)。

## 工作包

| 文件 | 範圍 |
|---|---|
| [01_EXECUTION_ARCHITECTURE.md](01_EXECUTION_ARCHITECTURE.md) | 模型、契約、可信度 |
| [02_EXECUTION_STEPPER.md](02_EXECUTION_STEPPER.md) | 基本逐步執行 |
| [03_CANVAS_HIGHLIGHT.md](03_CANVAS_HIGHLIGHT.md) | 高亮、跟隨、色彩 |
| [04_EXECUTION_HISTORY.md](04_EXECUTION_HISTORY.md) | 快照、回退、失效 |
| [05_VARIABLE_LIFECYCLE.md](05_VARIABLE_LIFECYCLE.md) | occurrence 與 producer 信任界線 |
| [06_STATE_TRANSITION.md](06_STATE_TRANSITION.md) | 狀態轉移與責任區分 |
| [07_INPUT_OUTPUT.md](07_INPUT_OUTPUT.md) | I/O Inspector |
| [08_NESTED_DEBUGGER.md](08_NESTED_DEBUGGER.md) | 巢狀 Frame 除錯 |
| [09_AUTO_PLAYBACK.md](09_AUTO_PLAYBACK.md) | 播放與停止條件 |
| [10_TEST_REPORT.md](10_TEST_REPORT.md) | 測試與驗收結果 |
| [11_BENCHMARK.md](11_BENCHMARK.md) | 效能量測界線 |
| [12_UI_UX_REVIEW.md](12_UI_UX_REVIEW.md) | 介面檢視與修正 |
| [13_PROGRESS_HANDOFF.md](13_PROGRESS_HANDOFF.md) | 交接、限制與下一步 |
