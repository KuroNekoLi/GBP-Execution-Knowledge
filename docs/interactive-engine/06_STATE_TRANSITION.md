# V5.5 · State Transition Inspector

State Changes 分頁只讀取目前節點既有 evidence 的 `execution.effects` 及 `execution.basis`。缺少記錄時顯示 UNKNOWN。沒有在此版加入 EJ、Authorization Queue 或 Activiti 資料列的合成 before/after 值。

以下責任邊界仍是檢視單一證據時的必要判讀：AUTH010 是預判；AUTH008 保存核決結果；BPM008 推進 User BPM；Queue Claim 不等於 Activiti Task Claim；ACTION_VAL 不等於 EJ STATUS_VAL；BFF End 不等於 User Task 完成或 Process Instance 結束。V1 Send Back 教學表格不自動套用到 V2 Navigate。

目前 evidence 沒有一套完整、可依 occurrence 播放的 state transition contract，所以 Inspector 不顯示看似精確的 Before/After diff。要擴充時，新增具來源版本、作用條件、寫入節點與適用 API 的明確 transition schema，再逐項測試；不得從服務名稱推斷 DB 寫入。
