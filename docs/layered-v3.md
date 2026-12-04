# V3 — Layered Execution Explorer

- app/layered.js：輔助精簡閱讀投影；核心操作、API、BPM、Service、結果；details 展開對應 flow-index 位置及 evidence，完整技術畫布仍用 GraphLayout、原 102 個 scenario。
- Confirm authorizationRequired 雙路徑保留可見。YES/NO 高亮是閱讀選擇，不改動技術畫布的 scenario；NO 的兩次 AUTH003 檢查均無例外才到 BOA_BPM_008，再進通知及 End。例外出口見 confirmOracleFull。後續已在技術畫布以 fork 模型新增 NO 成功分支，不新增 scenario 組合；兩路選擇為閱讀焦點。根層 Checker 接續僅 YES。
- 100030 HTTP OP2 → SaveAndConfirmProcess v108 → BPM009 → OP10 → 共用 Confirm v186。無 OP6/OP8 配置。6039 OP10 零筆不推定 fallback。
- 交易快照取自 BARGADEV20 Oracle 2026-12-03，Channel=5 / Entity=1；六 URI、533031、2009、共用 -1 共 18 筆。資料只存 evidence/layered-v3.js，UI 直接取用；不宣稱所選交易實際走過所有 API。
- 初始化結果為整體流程的 EJ、Instance、Task；WFMSRV0021 不宣稱單獨建立全部資料。Approve/Reject 不等於 User BPM End，V2 Navigate 結果待驗。
- 新增其他 Gateway 並列路徑時，需逐邊核對版本 XML，區分閱讀高亮與 execution scenario；同一條路徑中的多次條件不得合併成同一時點。
- 不修改原資料庫，不 commit/push；保留原路徑及研究。

## 2026-12-03 驗收

- 102/102 原路由、44 次完整展開、223 個流程位置、221 研究紀錄、63 張資料表。
- V3 實際 Chrome 測試：533031 初始化 Mapping、6097 OP3、卡片展開、Confirm YES/NO 高亮及兩條保留、393/320px；原技術畫布與深連結回歸通過。
- Chrome 桌面及手機截圖檢視後提高未選分支文字對比。截圖位於 /tmp/gbp-v3-20261203，不入版控。

## 單一技術畫布整合

- 預設技術畫布。根階段及收合 BPM 卡附核心跨系統摘要；交易選單直接將同一 Oracle 快照 Mapping 加到 OP 卡片。API 結束卡顯示選定條件的 EJ／Queue／Instance／Task 預期結果，不冒充 runtime trace。
- Confirm 6038 與 100030 內層流程新增 fork {gateway, join, key, values}；分支 step.branch 為 yes/no。兩條均保留於索引；選擇僅改高亮，不重新刪除節點。
- GraphLayout 以兩欄分流、正常條件成功出口匯合於 BOA_BPM_008。NO 位於左欄、YES 在右欄向右展開子流程，避免深層子流程將 NO 推遠。YES/NO 各自的前置條件、其他例外出口仍查完整 Oracle XML。
- 根層 Checker 是僅 YES 條件接續；NO 選定時 Checker、Authorize 與後續淡化，虛線標示條件接續。不是在真實交易執行兩條路，也不是選 NO 後仍有核決工作。
- 其他 Gateway 目前保持既有 scenario/when 模型；後續有證據可逐步移植 fork/多路徑。尚未建立所有例外出口的互動畫布。

後續 Gateway 多路徑模型已由 routes DAG 取代原單一 fork：參閱 [Gateway 多路徑技術畫布](gateway-v4.md)。
