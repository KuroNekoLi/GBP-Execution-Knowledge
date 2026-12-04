# V5.4 · Variable Lifecycle Inspector

Variables 分頁顯示已被路由引擎導出的 Gateway occurrence：完整路徑、變數名、值、scope、DERIVED/SIMULATED 狀態及 producer 信任狀態。情境帶入值標 DERIVED；使用者直接選擇標 SIMULATED。這只表示模擬器採用的 branch input，不表示上游服務實際設定了值。

Consumer 能由 `flow.routes.gates` 和 outgoing edge 直接確認。大多數 producer、input source、resolver/transformer 與 Assignment 沒有可確認的本地證據，因此欄位顯示 UNKNOWN；本版不補造 `financial`、`sendIntiated` 等變數來源。`approvalCompleted` 有本地靜態研究記錄 `approveCheckResult`：BAR 正常回應 `authCompleted` 經 `AuthorizationCompletedCheckTransformer` 映射至此變數。Inspector 將這個來源標 DERIVED，並連回該 evidence；執行時採用的 yes/no 仍是教學情境值，不能據此推成 runtime producer 已執行。

同名變數按 occurrence 與 scope 分列，不跨 Gateway 傳染值。重複 Gateway (例如 `exceptionRaised`) 的每次選擇有自己的完整路徑。未實際經過的 Gateway 不產生變數 occurrence。
