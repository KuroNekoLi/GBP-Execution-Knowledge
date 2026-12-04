# GBP Execution Knowledge V2 — Cross-System Architecture & Visual Semantic Design

## 資料模型與呈現

- 保留原單一畫布、20 個流程、8 種 Checker 情境及原 ID。架構總覽是獨立研究檢視，非新增執行順序。
- CSS custom properties 位於 app/styles.css 的 V2 system palette；notation.systems 定義詞彙。色彩與文字同時提供，不以色彩表示業務結果。
- app/architecture.js 只定義視覺呈現與責任連結；data/nodes/architecture-v2.js 與 data/evidence/architecture-v2.js 保存研究內容、證據、限制；工具重產 catalog.js。
- 可選 evidence.system 經 reindex 驗證；既有 execution.layer 保留。BFF→BAR 和 BAR→BFF 仍是方向標記，採雙色，不把它誤認成另一個服務。business 為業務／前端視角，不證明 Angular 內部實作。未標記責任保持中性。
- 系統聚焦僅淡化其他可見卡片，不改變 GraphLayout、scenario、可達性或執行箭頭；沒有相符的已展開節點時提示查閱架構總覽。Admin／Oracle 等研究可不在執行線中。

| 系統 | 主色 | 淺背景 |
|---|---|---|
| Angular／業務視角 | #64748B | #F1F5F9 |
| BFF | #2563EB | #EFF6FF |
| BAR | #7C3AED | #F5F3FF |
| Admin／UMS | #B45309 | #FFFBEB |
| Activiti User BPM | #15803D | #F0FDF4 |
| Oracle | #475569 | #F8FAFC |
| Host／Microservice | #0E7490 | #ECFEFF |
| 共用或未分類 | 中性 | 中性 |

紅色保留給錯誤／警告語意，不作為系統顏色。Host 目前為預留語意，沒有證據的執行節點不強行著色。

## 證據邊界

- 2026-12-03 Oracle 配置證據：URI 6038 Mapping、BAR Action、共用 BPM 部署版本。配置不等於 runtime trace。
- 6038 主圖為需核決、sendBackAction=yes、OP6 成功的選定摘要；完整其他分支與交易專屬 BPM 以研究節點補充，不能當成全部交易固定流程。
- 100000、6097 從 GBP 專案保存的 MC_001／MC_003 Complete BPMN Explorer 的 MODELS.v2 重新擷取全部節點與 Sequence Flow，保留 ID、原始條件、delegate 與已保存的 XML SHA-256；版本資料不混入其他版本；6097 已作為主畫布的獨立互斥入口，100000 保留獨立研究。6097 V2 專屬 Navigate Binding 未重新驗證。
- Admin 與 BAR 內嵌相同核心授權類別；遠端 Admin REST 及 BAR 本地計算皆有靜態證據，不能推定現行 DEV 個案使用哪一條。Matrix 更新不代表 Queue 自動重建。
- Approve/Reject 與 User BPM End 分開，既有 Send Back 人工接續與情境規則不變。
- 本版本不執行業務 HTTP、DML、部署、Git commit 或 push。

## 驗收

重建索引、執行 routing 測試及 browser regression；新測試驗證架構入口、版本研究、定位、系統聚焦不改邊數、393/320px 寬度及舊路徑。既有研究面板為 deep dive 與資料／runtime 視角，不另建平行資料庫。

### V2 2026-12-03 實際驗收

- 索引：20 流程、85 流程位置、136 研究節點（新增 13）、8 個情境，引用完整。
- Routing：8/8 通過。
- Browser：16 次全展開布局、85 流程定位、54 純研究紀錄、52 張資料表、舊互動及 V2 新互動均通過。
- 393px／320px 窄視窗驗證通過；file:// 與 loopback HTTP 均通過，0 JS 例外、0 外部請求、0 載入失敗。
- 100000：37 節點／46 Sequence Flow；6097：28 節點／33 Sequence Flow。另保留 URI 6079/100030 的配置索引，尚未重建完整專屬執行圖。
- 實際 Chrome 截圖檢視後補充四色速覽，使手機首屏更易辨識。截圖輸出至本機 /tmp/gbp-v2-acceptance-20261203（不入版控）。

## Authorize API 路由深化 · 2026-12-03

- maker-checker/authorize 是 API 版本選擇卡，兩個按鈕直接顯示 URI。authorize-entry 依 authorizeApi 值投影 api-6039 / mapping-6039 / bpm-6039 或 api-6097 / mapping-6097 / bpm-6097；不把兩個 API 串成順序。
- checker-approve 保留 v187 的教學深入子流程，新增 rekeyValidated、BOA_EJ_019 與 authorizerAction 分開、approvalCompleted Gateway、AUTH003 與 exceptionRaised 分開、AUTH008_1 後 Gateway 與明確 BFF End。待查不畫假 End。
- checker-approve-v2 對照 MODELS.v2：OP3 直接到 AUTH008_2；sendBack 使用 BOA_BPM_008_v2。V2 不推定 V1 Maker Task 回返，也不使用 V1 BAR Runtime 深入流程。
- 舊 #at=authorize/... 及 #at=checker/approve/... 深層路徑自動轉成 authorize/bpm-6039/...；新路徑明確指定版本。API 切換保留相容情境，丟棄不相容的下游展開。
- OP3/4/5/10 依交易 Mapping 動態分派。2026-12-03 額外查詢 6039/6097 個別 TXN Mapping 時 Oracle ORA-12170，未新增未核實的 mapping 值；來源為先前配置查證及保存模型。
- 17 個情境：原 8 個 V1、7 個 V2、2 個 Rekey 未通過。通知 error boundary 仍保留在原始 BPMN 證據中，未作為主圖可選情境；V2 BAR Binding 及 Runtime 不宣稱已驗證。

## Initialize／Confirm API 路由深化 · 2026-12-03

- 6037/100000、6038、100030 HTTP 入口皆 OP2；100030 的外層 BPM 再分派 OP10（重查更正）。使用各自 URI ID 查 Mapping，不將 BFF URI 6097 認作 BAR Action 6097。
- Initialize V1/V2 主畫布投影 financial=no、menuInitiation=yes、confirmRequired=yes；V2 再採 sendIntiated=no → opType7（delegate OP1）。其餘替代分支在兩版完整 BPMN 證據保留。Maker 填表與 Summary 是 BFF End 之後的人工操作。
- Confirm v186 靜態依據為保存的 XML 解析教材（process definition 2965037、deployment 2965001）。選定規則評估成功、需核決路徑：EJ006 → EJ001 → EJ025 → OP8 → EJ026 → AUTH001 → EJ020 → OP1/OP6 → AUTH002 → BPM008 → 通知 → BFF End。OP1 後另有 AUTH003/exceptionRaised；例外出口、無核決 OP3 分支在獨立研究，不假造 Checker 後續。
- 先前 100030 查詢 ORA-12170 的限制已由後續重查解除。重查證據見下一節；個案入參及實際執行仍未驗。
- 獨立 initializeApi / confirmApi / confirmRoute 選擇與原 17 Authorize 情境組合成 136 個教學情境（歷史初版，重查後縮減至 102）。預設 6037/6038/6039、Confirm OP1；切換 API 保留其他相容選擇；舊 maker-create/initialize、maker-submit/need 等連結轉入原 V1 BPM 路徑。
- 驗收：136 個路由組合全數測試（歷史初版）、48 次代表性完整展開幾何檢查、所有深層連結／研究資料、四個新 API 選擇、既有 Authorize 選擇、窄視窗與本機 HTTP/file URL。保留所有未提交修改；不做 commit/push。

## Oracle 恢復連線後更正 · 2026-12-03

- BOA_URIS 六個 API HTTP 入口皆 OP2。100030 TXN_CODE=-1 OP2 → SaveAndConfirmProcess v108 (2955977 / deployment 2955001)，OP10 → BOA_UTLC_SRVC_PRCSS_002 v186 (2965037 / deployment 2965001)。
- 外層 XML：Start → BOA_BPM_009（springsInvoker）→ boa_txn_confirm（businessProcessor.execute(execution,10)）→ End。已接入可展開畫布，內層 End 正常返回外層 End。
- 重新以 XMLTABLE 解析 Confirm v186 的 32 節點與 38 Sequence Flow（含 boundary event）。兩版證據及 100030 全 28 筆 Mapping、六個 URI OP 統計均收錄。
- 100030 無 OP6/OP8 配置，不再模擬為已配置的成功情境；主圖為前置 exceptionRaised=yes 跳過 OP8，後續 sendBackAction=no 且 exceptionRaised=no 的選定 OP1 路徑，這些條件能否在個案同時成立仍未驗。共用 BPMN 所有分支仍完整保留。
- 6039 無 OP10 配置，但 v187 BPMN 保留 OP10；不由零筆推定 fallback、錯誤或跳過。原 ORA-12170 已解除。保留現有工作樹，未提交或 DML。
