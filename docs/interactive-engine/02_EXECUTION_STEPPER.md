# V5.1 · Execution Stepper

在既有 toolbar 啟用「執行除錯器」，同一張技術畫布出現收合式控制列。Start、Previous、Next、Reset、Stop 及進度與目前 occurrence 可操作。引擎會預載該根流程可達的 detail flows；這是本機靜態資料讀取，不會呼叫 GBP。

下一步依 flow 定義計算。線性 flow 以 scenario 的 `when` 過濾；route flow 沿 `edges` 選邊。情境值可用時標 DERIVED；明確選擇用 SIMULATED；缺少或不支援時停止並標 UNKNOWN。遇到 `handoff:true` 不會自動進入 Maker 人工續作。

每次執行狀態顯示「SIMULATED」語意；沒有 runtime event、service request 或 DB write。既有 API/Mapping 資訊留在原節點和技術證據中，本模組不聲稱驗證呼叫成功。
