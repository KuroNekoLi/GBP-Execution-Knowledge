# V5.0 · Execution Architecture & Data Contract

## 架構

`GbpExecution.create({root, scenario, loadFlow, getFlow, onChange})` 建立一個可測的 Session。模組不依賴 DOM。`app/main.js` 負責畫布、情境選擇及控制 UI，`app/layout.js` 保持圖形投影與座標責任。

| 概念 | 實作 |
|---|---|
| ExecutionContext | root flow、教學 scenario、 occurrence choices、目前狀態 |
| ExecutionSession | `GbpExecution.create` 回傳的 start/step/history/reset API |
| ExecutionFrame | flowId、巢狀 path、cursor、完成狀態 |
| Cursor | route flow 用 `routes.entry` 和 `edges`；線性 flow 用 steps 順序與 when |
| History / snapshots | 每次教學控制、變數 before/after、Call Stack 前後快照 |
| VariableOccurrence | 以完整 occurrence path 為 key，另存 scope、值與信任狀態 |
| EvidenceReference | flow step.node 對應既有 catalog/evidence；缺值標 UNKNOWN |
| StateTransition / I/O | 從既有 evidence.execution/inp/out 讀取；不存在時只呈 UNKNOWN |

目前 session 記錄步驟 ID、node ID、frame path、呼叫堆疊、Gateway 選擇、模擬狀態與研究節點引用。靜態流程定義、模擬結果、實際 Runtime trace 分層；所有 UI 控制生成的 history 均為 `SIMULATED`。Evidence status 預設 `UNKNOWN`，不把靜態節點存在誤當 runtime 證明。

## 執行來源

- Linear flow：套用 `when` 後依 `steps` 陣列順序推進。
- Route flow：從 `routes.entry` 依 `edges` 推進；Gateway 由同一個 step ID 的 `routes.gates` 定義其 key/values/axis。
- Nested call：`detail` 建立新 frame，parent cursor 預先推進；子流程結束才返回父 frame。
- DOM、SVG、卡片座標與 `GraphLayout` 節點排列不會決定執行順序。
- 多條未標語意的 edge、未知 Gateway、缺 gate 定義及人工 handoff 都停止在 UNKNOWN／等待狀態。

## 相容與限制

兼容既有 classic scripts；Node `require` 只供單元測試。未引入套件。DAG 只代表本地已建模路徑；不模擬平行 token、事件、retry、transaction boundary、計時器或 runtime variable evaluation。交易 Mapping 仍由既有 UI/資料展示；引擎不因 mapping 查無值而推斷實際 fallback 或服務錯誤。
