# Gateway 多路徑技術畫布

## 使用方式
技術畫布仍為預設。Gateway 顯示所有已建模替代路徑。按下 YES、NO、Approve、Reject、Send Back 或其他條件只改變高亮；未選分支與其可展開子流程保留。待查不是 BPMN 實際分支，僅停止目前執行推演。選擇以 Gateway occurrence path 保存，同名參數不互相污染。

## 資料及布局契約
- flow.routes = {entry, edges, gates, returns}。edges 為同層 [from, to] 或 [from, to, value]。gates 的 key 是原參數名，values 是可選條件，default 是教學預設，axis 可連接既有情境。returns 明確允許正常返回上層，不能把所有 End 自動接到下一個人工作業。
- reindex 驗證來源 ID、條件值、終端返回、可達性、無循環。路徑選擇不使用 when 刪除 routes 節點。API 版本切換仍使用既有 scenario。
- rank 布局先安置同層兄弟，再展開子流程；新 DAG 邊與跨層返回採避障折線。淡色表示未選的靜態條件，不代表交易失敗。
- Initialize 6037/100000：financial、inLimit、menuInitiation、confirmRequired、authorizationRequired、sendBackAction、三處 exceptionRaised；100000 額外 sendIntiated。來源是保存 MC_001 的 MODELS.v1/v2。不同 End 按原因展示，同一 XML End 可能投影多個結果卡片；不代表新增 XML End。
- Confirm 6038/100030：前置 exceptionRaised、bizExceptionRaised、authorizationRequired、sendBackAction 的三條條件、三處 AUTH003 後 exceptionRaised。EJ023 例外出口不經 BPM008；100030 內層 End 可返回外層，但例外狀態不直接接 Checker。100030 OP6/OP8 無配置，仍畫出共用 BPMN 靜態節點，不宣稱能實際成功執行。
- Authorize 6039/6097：rekeyValidated、authorizerAction、approvalCompleted、exceptionRaised；6039 保留原深入子流程，6097 依版本投影。共用 AUTH008_1 路徑可按教學分支重複投影，不代表多個原始節點。6039 的 Send Back Navigate menuInitiation 分開呈現。
- 通知 error boundary、未建模的底層 Java/BAR 例外和不具證據的 runtime 行為仍保留研究層；本次不宣稱所有 BPMN 與 Java 分支都已圖形化。

## 驗收
2026-12-03：102/102 原路由情境及新增條件驗證、44 次完整展開（最多 178 卡）、317 個深層位置、249 研究記錄、63 表格；Chrome 393/320px、本機 file/HTTP、零 JS exception / 外部請求 / 載入失敗。實際截圖檢視後將兄弟分支固定在相鄰欄位。截圖 /tmp/gbp-gateway-v4-20261203。不改 Oracle，不 commit/push。
