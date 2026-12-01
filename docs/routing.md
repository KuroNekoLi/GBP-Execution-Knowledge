# 條件分支、退回與重複執行

遇到「如果……就……」「退回」「再跑一次」時，先回答兩個問題：**誰讀取哪個值？它決定的是下一個工作點，還是當下的一個資料操作？** 例如 BFF 選擇是否呼叫 Navigate，與 User BPM 選擇退回哪個工作，是兩次判斷，各有自己的輸入和版本。

## 先決定要改哪裡

| 在來源看到什麼 | 現版應怎麼記 |
| --- | --- |
| A 內有 A1、A2、A3，做完 A3 接到 B | 將三步放進 A 的子流程。引擎會自動接回 B。 |
| 一個判斷有多個出口 | 在判斷點的研究紀錄列出各條件及目的地；流程的 `summary` 說明目前展示哪條路，`steps` 只放該路徑依序發生的事。 |
| 完成目前工作，再回到先前的工作點 | 記錄當前工作、完成動作、判斷條件及目標 task definition key。回到同名工作時，區分工作定義、流程實例與本次 task ID。 |
| 每個 Path 都執行相同的保存步驟 | 記錄迭代集合、單次處理及離開條件，在「逐 Path」下展示一輪。零筆、提前停止、錯誤後繼續等行為須查來源。 |
| 下一個工作相同，只有寫 EJ 等效果有條件 | 使用 [執行標記規範](execution-markers.md) 的 `execution.conditional`，把成立條件放在 `basis`。 |
| 等待認領、人工重新送審、技術重試、例外或並行 | 記錄觸發者、恢復位置、終止或會合條件。只有來源能證明先後時才排成順序。人工重送和自動重試要各自取證。 |

## 已核對的 Checker 例子

| 哪一層在判斷 | 到達判斷點的前提 | 判斷與下一步 |
| --- | --- | --- |
| BFF Service BPM v187 | 共用核決流程已解析核決動作 | `authorizerAction=approve` 走 BOA_AUTH_010；`reject` 走 OP4；`sendBack` 走 OP5。 |
| BFF Service BPM v187 | Approve 已取得 BOA_AUTH_010 的結果；BAR 的 `authCompleted` 已映射成 BFF 的 `approvalCompleted` | 字串 `"yes"` 走 OP3 → OP10 → BOA_BPM_009 → BOA_AUTH_008_2；字串 `"no"` 直接到 BOA_AUTH_008_1。 |
| BFF Service BPM v187 | OP5 已進入共用的 BOA_AUTH_008_1，其後的 gateway 再檢查動作 | `authorizerAction="sendBack"` 才走 BOA_BPM_008 Navigate。同一 gateway 另有明示的「不等於 sendBack」出口到 BAR_USR_017。 |
| Activiti User BPM v146 | `authorization` 工作已完成，且流程選到 `authorizerAction="sendBack"` | 下一個 gateway 依 `menuInitiation` 選目的地：字串 `"yes"` 回 `captureForm`，字串 `"no"` 回 `initiate`。 |

BFF 模型根據保存的 `MC_003_Checker_V1_V2_Complete_BPMN_Explorer.html` 中 `MODELS.v187.flows`。User BPM 條件根據 `BOA_UTLC_USR_PRCSS_001_v146.bpmn20.xml` 的兩個 gateway（ID 分別以 `sid-53959A2C`、`sid-00BE93EF` 開頭）。跨層映射與 Navigate 的職責可對照 CodePilot GBP KB19 §§2–6、9 和 KB21。這些是各版本模型允許的路徑。若要判斷某筆交易實際走哪條，另需同筆交易的流程定義版本、工作歷史與當時參數。

## 給 AI 的操作順序

1. 用 `data/flow-index.js` 找判斷點。只讀所屬 flow、該步的 evidence 和本次需要核對的來源。若同一服務出現多次，記下**流程 ID、步驟 ID、模型節點 ID**。例如 BOA_AUTH_008_1 與 BOA_AUTH_008_2 呼叫同一服務，各自的後續不同。
2. 在該研究紀錄的 `note` 記下條件與去向，`source` 記下模型版本、gateway 或章節，`kind` 區分靜態模型與個案觀察。若條件只適用某版本，且研究 ID 也被其他版本重用，另建該版本的研究記錄。下列是可複製的筆記格式，填入既有欄位即可。
   
   > 觀察層與版本＝…。到達前提＝…。由…產生參數…，由…讀取。值／型別… → 目的節點…；值／型別… → 目的節點…。預設出口／缺值處理＝…。主圖選取＝…。來源＝…。
3. 對照原始判斷式的型別、大小寫、相等或否定，以及預設出口。只看到 `"yes"` 和 `"no"` 時，缺值、空字串或其他值記「待查」。有多條同時成立時，查 gateway 類型、求值優先序或是否同時啟動。
4. 確認每條路的結束方式：接回哪個共同步驟、停在哪個人工工作、拋出例外，或哪一層已結束。BFF 回應成功、EJ 終態、核決完成、User Task 完成及整個 User BPM 結束需要各自的證據。
5. 移動或刪除判斷點前，用 `rg -n -F '模型節點 ID' data docs` 搜尋入口、目的地與研究文字，也查 flow 中使用的步驟或研究 ID。更新仍引用舊位置的條件說明，並重跑 `python3 tools/reindex.py`。索引只檢查已建模的結構，文字中的路由需逐條人工核對。

## 驗收與畫布擴充

**現版驗收。** 首頁應寫明所選情境。以 v187 為例，對照 yes 與 no 的預期第一站，只有 yes 可進主圖的 OP3；再獨立核對 v146 的兩個退回目的地。驗收也要涵蓋一個缺值或未驗證案例，預期結果可以是「待查」。展開與收合任一步驟後，原有的子流程末端仍正確接續。若只補了研究文字，在該節點的說明中驗證讀得到條件和來源即可。

**後續擴充退回連線。** 判斷卡片直接提供選項，選中值高亮，後續圖只呈現該出口。切換情境後，同一張畫布只高亮該次路徑。業務退回需有「退回」文字和目的工作；目標藏在收合層時，提供定位到既有節點的操作。重複進入同一工作可以標示輪次；繪圖時依引用連線，避免為回圈無限複製子卡。

進一步實作一般執行轉移要擴充資料格式、驗證器與畫布。Phase 03 的 `steps` 支援 `id/node/detail/title/code/when/decision`；`detail` 描述包含關係。新格式應分開處理「巢狀包含」與「執行轉移」，再驗證失效目的地、同一服務在不同位置出現、並流會合、回到收合層、合法回圈與提前終止。既有虛線已有「主線摘要」的意思，請保留這個圖例。

## Phase 03：選定情境投影（已實作）

根設定 `scenarios` 列出合法情境，含穩定 id、values、label、scope；`defaultScenario` 指定預設。步驟可選 `when`（對 values 做字串精確相等的 AND 條件）與 `decision`（顯示目前條件值）。未設定 when 的步驟共用；detail 仍只代表巢狀包含。先投影選定步驟再排版，所以實線及接回不會通過其他情境。

目前選路控制位於判斷卡片內：識別核決動作卡片直接選擇 Approve／Send Back／Reject，核決完成判斷的結果卡片直接選擇 yes／no／unknown；Approve 支援 yes/no/unknown。unknown 只是教學停止展示標記，非 BPMN 實際值或終止操作。Send Back、Reject 的 approvalCompleted=n/a 不是實際參數。新交易、需核決、rekey 通過為選定前提；Phase 04 增加最終 Approve 的例外選路。

新增條件時須更新所有合法情境與對應來源；reindex 按每個情境驗證可達性、巢狀循環、空流程、條件欄位／值，索引收錄各位置適用情境。搜尋其他分支會明示切換情境並定位。尚不支援一般任意轉移、並流會合、提前終止穿越父層或實際回圈；不可用 when 假造那些語意。Phase 05 另補退回後的人工作業。

回歸：`python3 tools/reindex.py && node tools/test-routing.js`；測試所有情境的索引與畫布投影、分支順序、接回及未知結果停止。Chrome 另測 UI、搜尋跨情境與舊連結。

## Phase 04：Approve 的巢狀判斷

`approvalCompleted=yes` 到達 AUTH003 後，`exceptionRaised=no` 接 BOA_USR_020，`yes` 接 AUTH009 → EJ007，`unknown` 僅停止展示。選項直接放在 AUTH003 卡片；切換不清除上游 AUTH010 或 final 展開。三個選路變數皆以字串精確值投影，非實際服務執行。KB19 §2.2 確認靜態順序；例外資料實際寫入尚未驗證。

Stage/Path 在 AUTH010 的 remaining 子流程中是 UMS 運算概念分解；不以單一 yes/no 反推特定 Stage 結果或 Parked 原因。一般 BB_0001 的操作檢核通過情境才顯示此路徑；業務例外核決的前置分流仍留研究說明。AUTH010 不標核決寫入；AUTH008_1／2 共用服務的條件式副作用留在研究資料，不虛構完整 Stack 3 路徑。

## Phase 05：人工接續與重用流程

新增根層目標步驟 `handoff:true`：用不同顏色的虛點線表示兩次人工作業之間的等待／接續，父層展開後由末端葉節點接入，不畫自動執行的摘要線。新增終端葉節點 `revisit:"maker-submit"`：經使用者點擊只定位已存在的前置根步驟，不增加執行邊，不執行 API。驗證器檢查目標在同情境可達且先出現。這兩項不是一般任意跳轉／迴圈執行引擎。

Send Back 的 menuInitiation=yes/no 代表已知 v146 的兩種退回目的地，卡片內選擇，不修改實際 BPM 變數。Resume 後 Next 的入口依前端與 BAR 條件判斷，未將 Navigate／Initialize 畫成兩個必經 API。人工重新送審是新請求，Queue Regeneration 可產生新 Queue 及新 Task、沿用原 Instance；舊輪次隔離未全面證實。

## Phase 06：Reject 的條件式 BAR 後續

維持 v187 OP4 → AUTH008_1 → BAR_USR_017 → BOA_USR_019。Stack 3 展開為所選正常 REST 路徑、檢核通過且抵達 flow_5.2；skipBpm=true 的略過效果卡不是服務呼叫，flag 由 REST 入口產生。其他分支及錯誤不推定。無 AUTH010、無明示 BPM008，也不建立 Maker 人工接續；2686 的三項狀態是研究證據而非模擬結果。
