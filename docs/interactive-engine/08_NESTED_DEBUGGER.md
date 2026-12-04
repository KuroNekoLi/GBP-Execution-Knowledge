# V5.7 · Nested Execution Debugger

Call Stack 以 `flowId` 與 occurrence path 區分相同服務在不同 frame 的身份。Step Into 執行目前 parent call 並進入 `detail` frame；Step Over 以摘要模式逐步走訪已建模 child path，仍會在 UNKNOWN Gateway、人工 handoff 或終止狀態停止；Step Out 執行到 child frame 完成並回到合法 parent cursor。Previous/Next 可回看 frame 快照。

摘要步驟仍記錄於教學歷程，標 `SIMULATED · Step Over 摘要`。它不是即時執行服務或自動套用未建模的服務副作用。Route terminal frame 依已建模 End 返回；沒有跨 frame 的特殊錯誤/例外語意時，不能視為完整 BPMN Runtime return semantics。
