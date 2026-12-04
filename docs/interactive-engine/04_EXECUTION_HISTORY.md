# V5.3 · Execution History & Session

歷程保留 step index、occurrence path、flow/node/step ID、控制方式、Gateway key/value、變數前後快照、Call Stack 前後快照、證據引用、SIMULATED/UNKNOWN 標記與時間戳。時間戳為 UI 記錄時間，不能當作 GBP 執行耗時。

Previous 還原模擬 snapshot；Next 在已回退的歷史區間重播快照。新的步驟會截掉指標之後的未來歷史。這不等於 Oracle rollback、Activiti compensation 或真實交易撤銷。

更改已走過 Gateway 或 scenario decision 時，history 在最早受影響的 occurrence 前截斷，cursor 回到該判斷；API 路由情境改變時重建根 Session。相同變數名以不同 occurrence path 和 flow scope 分別存放，例如多個 `exceptionRaised` gateway 不共享全域 Boolean。
