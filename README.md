# GBP 執行流程知識庫

在瀏覽器開啟這個資料夾的 `index.html`，保留所有檔案的相對位置。網頁沒有外部資源。如果瀏覽器限制開啟本機檔案，在此資料夾執行 `python3 -m http.server 8765 --bind 127.0.0.1`，再開啟本機 HTTP 服務（127.0.0.1:8765）。

## 瀏覽流程

首頁是 Maker／Checker 交易生命週期的單一流程圖。Phase 01：四個執行階段（Maker 建立、送審、Checker 接手、執行核決）與一個無執行箭頭的結果檢視入口。點「Maker 交易送審」可展開 Confirm v186，再深入 `BOA_AUTH_002` 和 `AUTHWF2010`。點「Checker 接手交易」可追到查找、檢視與認領；點「Checker 執行核決」可追到提交核決決定。核決展開後，可使用判斷卡片內的情境控制切換歷史 v187 的 Approve yes/no/待查、Send Back、Reject 正常路徑。實線是目前展開的執行順序。虛線保留父層的主線摘要。

卡片上方標示業務操作、BFF 編排、BAR 內部或跨層方向；下方可看到「更新 EJ」「保存表單」「推進 User BPM」等效果。「依條件」的成立條件可點開節點查看。點工具列的「執行標記」可切換簡潔檢視。搜尋「更新 EJ」能直接找到相關步驟。

拖曳畫布空白處往任意方向移動。一般滾動用來移動視野，Ctrl／⌘ 加滾輪或工具列用來縮放。選百分比回到起點，按「全部收合」只看母流程。

節點旁的「i」或沒有子流程的節點可打開技術說明。搜尋可以定位圖上步驟，也可打開沒有畫進主線的研究資料。欄位資料血緣、SQL 與 DEV 快照收錄在「研究資料」。本版承接 v4.1 的靜態研究與既有觀察。Checker 部分依 CodePilot MCP 的 GBP 研究和保存的 v187 BPMN，適用條件與證據可從節點查看。

## 維護資料

| 要改的內容 | 開啟的位置 |
| --- | --- |
| 選擇母流程 | `data/graph-root.js` |
| 調整執行順序、掛入更深的流程 | `data/flows/<流程 ID>.js` |
| 研究說明、配置和條件關係 | `data/nodes/<主題>.js` |
| 程式名稱、研究依據、I/O 與教學資料 | `data/evidence/<主題>.js` |
| 執行位置、效果與證據規則 | [執行標記設計與維護](docs/execution-markers.md) |
| 判斷參數、退回、迴圈與路徑驗收 | [條件分支與退回指引](docs/routing.md) |
| 將教材引用或掛到主題、共用導讀、交付離線附件 | [教材收錄與掛載](docs/learning-materials.md) |
| 來源衝突、版本變更、資料分工、查錯與交接 | [知識庫日常維護](docs/knowledge-maintenance.md) |
| 新增母流程、子流程、驗收的 AI 規範 | [AGENTS.md](AGENTS.md) |

資料修改後執行 `python3 tools/reindex.py`。索引會檢查引用並重算定位。細節在展開時載入，編輯單一節點時可先查索引，再讀相應主題。

## Phase 02 · 從政策到核決工作

展開 Maker 交易送審 → 建立核決工作 → 執行核決工作流程 → 取得這筆交易的核決要求 → 取得初始核決要求。UMS 節點的研究詳情包含 TXN-001 的 Slab／Matrix 概念與初始要求資料流；Matrix 研究說明包含單 Checker 資格案例。建立各 Path 的核決工作可展開原本 Master／Detail 保存順序，並由研究詳情檢視 501／701 的資料映射。教學關係圖不是執行箭頭；實際 UMS 部署分派、完整 API 契約與 Commit 邊界仍待核對。

## Phase 03 · 核決情境切換

展開 Checker 執行核決，在「識別核決動作」卡片直接選擇 Approve、Send Back 或 Reject；Approve 的「回傳核決判斷結果」卡片再提供完成預判選項。切換時保持當前判斷卡片的位置及前置流程。選定路徑即時投影，其他分支不畫入執行線；待查停止在核決完成判斷。搜尋其他分支會切換至適用情境並定位。結果檢視仍是既有證據，不是模擬交易。退回人工接續、業務例外與 BAR 深入流程見後續主題。

## Phase 04 · Approve 完整流程

展開 AUTH010 → 計算目前及後續核決要求，可追查 Queue 運算列、Stage、Path，再接回 BAR 整體判斷及回傳。教學資料採 TXN-001／501／701，與 Phase 02 一致；預判不寫入 Approved。Stage／Path 為同一運算的概念拆解，下一 Stage 查詢有條件，不是額外 REST。

結果卡片選 yes/no/待查；最終 yes 分支的 AUTH003 卡片再選 exceptionRaised=no/yes/待查。AUTH008_1／2 共用 REST，條件式更新及 Save、Task Complete 責任界線見研究詳情。例外 yes 的 AUTH009→EJ007 僅確認歷史 v187 編排位置，交易副作用待驗。正常 BB_0001、操作允許與 rekey 通過為選定前提，非完整錯誤路徑或即時模擬。

## Phase 05 · Send Back 與重新送審

展開 Send Back → Navigate，在退回工作點卡片依 v146 的 menuInitiation 選 captureForm／initiate；成功完成舊 Task 才接續新 Maker Task。Checker 通知後以不同顏色的人工接續箭頭連至 Maker 接續區（不是自動 API 呼叫）。展開 Resume、恢復表單、人工修正及依條件接續；最後的「定位既有 Maker 送審流程」按鈕只移動畫布至原 Confirm 母節點，重用既有流程與研究資料，不產生新的 Instance 或無限複製。2144 三輪實證收錄在最後的研究節點。

## Phase 06 · Reject 完整流程

選 Reject → 展開「處理拒絕核決結果」→ 取得交易、操作檢核、Queue 更新、條件式後續。後續子流程選 REST skipBpm=true 且抵達 5.2 的靜態配置，略過 Task 相關服務的卡片表示配置效果而非執行；EJ 若成功更新為 3。2686 歷史證據與三種核決比較從研究詳情進入，不新增虛構執行步驟或 Maker 自動接續。

## Phase 07 · 概念與研究證據整合

以主題而非投影片頁次組織知識。共通研究入口提供四大機制分工與 4-Eye／N-Step；Checker 卡片提供清單篩選、ACTION_VAL、認領與引擎任務的區分及 DEV 2741 實證；送審與退回的相關參照接續同一組研究紀錄。既有來源定位保留供查證，不新增教材頁碼導航、投影片索引或附件，不改執行圖。

## v1.0.0 · 全站驗收

正式版包含 20 個流程、85 個流程位置、123 個研究紀錄及 8 個選定核決情境。完整驗收與限制見 [版本驗收報告](docs/release-acceptance.md)。

重建索引後執行 `node tools/test-routing.js` 與 `node tools/test-browser.js`。瀏覽器測試需 Node.js 22+（內建 WebSocket／fetch）及 Chrome；預設使用 macOS Google Chrome for Testing，可用 `CHROME_BIN` 指定其他 Chrome 執行檔。
