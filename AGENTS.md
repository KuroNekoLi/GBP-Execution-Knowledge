# GBP 執行流程知識庫的維護規範

## 依任務找到做法

| 接到的任務 | 從這裡開始 | 交付前要能回答 |
| --- | --- | --- |
| 某主題有簡報、PDF、影片、HTML 課程或習題 | [教材收錄與掛載](docs/learning-materials.md) | 掛在哪一步、讀哪一節、從哪個入口能找到，原檔是否能開？ |
| 拿到一份新研究、舊結論互相矛盾、名稱或版本改了 | [知識庫日常維護](docs/knowledge-maintenance.md) | 是哪個版本的哪個結論改變？哪些引用也要修？ |
| 新增、移動、刪除步驟或包上母流程 | 本頁下方的操作手冊 | 原有子流程末端現在接去哪裡？ |
| 要說明 BFF、BAR、EJ、Queue 或 User BPM | [執行標記](docs/execution-markers.md) | 資料支持哪一個動作？成立條件是什麼？ |
| 要記錄參數改道、退回、重試或逐項重複 | [條件分支與退回](docs/routing.md) | 誰讀取哪個參數，在哪裡重新進入或停止？ |
| 第一次接手、上下文不足、驗收失敗或需要交接 | [最小閱讀順序、驗收與交接範本](docs/knowledge-maintenance.md) | 下一位能從檔案、穩定 ID 與證據重現結果嗎？ |

## V3 漸進閱讀層

先讀 [V3 閱讀層與分支維護](docs/layered-v3.md)。精簡視角是既有流程證據的教學投影，不是第二套執行引擎。

## V5 互動執行理解引擎

新增或修改執行除錯器前，先讀 [V5 文件索引](docs/interactive-engine/README.md) 與 [執行資料契約](docs/interactive-engine/01_EXECUTION_ARCHITECTURE.md)。`app/execution.js` 是獨立於 DOM 的教學模擬模型；linear flow 依 `steps`/`when`，route flow 依 `routes.entry`/`edges`/`gates`。不可依 DOM、卡片座標或 layout 投影推導執行順序。

教學 Session 狀態標 SIMULATED；靜態流程/配置推導標 DERIVED；直接 runtime 證據才可標 VERIFIED；缺證據一律 UNKNOWN。不可把變數選擇當成 producer 已執行，不可合成 I/O 或 DB before/after。未知、未建模多路徑、handoff 或事件語意應停止，不可以 DAG 猜測 BPMN Runtime。

Gateway 變數按 occurrence path 與 scope 分開；改早期條件要失效後續歷史。Previous 只回復本機模擬 snapshot，不是 Oracle rollback。自動播放維持唯一 timer，對等待、UNKNOWN、handoff、End 及頁面離開清理 timer。UI 必須保留系統色彩與原單一畫布。

驗收至少執行 `node tools/test-execution.js`、`node tools/test-routing.js`、`node tools/test-browser.js`、`git diff --check`，並更新 [V5 測試報告](docs/interactive-engine/10_TEST_REPORT.md) 與交接。效能數據需有實測命令和樣本；不能以代理值冒充 FPS/heap。

## 共用服務定義

新增共用服務先讀 [共用服務參照](docs/shared-services.md)。定義與呼叫 occurrence 分離；視覺入線與出線合併至 canonical 卡，原執行位置與邊保留；不可依名稱自動合併或用合併後的視覺圖推導執行。

## V2 跨系統架構

新增元件責任、系統色彩或 API 版本時，先讀 [V2 架構及語意色彩維護](docs/architecture-v2.md)。架構總覽與研究入口不是第二條執行主線，不得以責任關係推定執行順序。

## 先讀要改的範圍

1. 讀 `data/graph-root.js`，確認畫布的母流程。
2. 用 `data/flow-index.js` 查服務或步驟所在路徑。用 `data/catalog.js` 查研究節點 ID 所屬主題。兩者由工具產出。
3. 只讀相關的 `data/flows/<流程>.js`、`data/nodes/<主題>.js` 與 `data/evidence/<主題>.js`。需要確認跨層接續時，再讀直接上層及下一個兄弟步驟。要核對來源時依證據欄位追溯。

## 標記執行層、EJ、佇列或 User BPM

依 [流程卡片的執行標記](docs/execution-markers.md) 操作。先查該步驟的研究 ID 與來源，再改對應 evidence 的 `execution`。文件含位置與效果對照表、Save 的可複製範例、條件式效果、移除步驟與窄螢幕驗收。單純補標記時保留原有箭頭和層級。

## 參數改道、退回與重複執行

遇到 Approve／Reject／SendBack、依參數跳步、回到 Maker、例外出口或逐項重複，先讀 [條件分支、退回與重複執行](docs/routing.md)。依其中的操作順序記錄「誰判斷、讀哪個值、到哪一步、如何接續」，並核對適用版本。已建模的互斥路徑使用 scenario/when 投影；Initialize、Confirm、Authorize 的 Gateway 已採 routes DAG 模型，所有已建模分支保留、選擇只淡化。新增分支依 docs/gateway-v4.md 驗證原始 Sequence Flow、每個判斷時點及獨立出口；未建模替代路徑留研究說明。

## 單一畫布與展開規則

- 整個網站以同一張執行圖呈現。跟隨垂直箭頭閱讀同層步驟。點開一個步驟後，在其右下方展開同一次執行的子步驟，讓下面的節點為子流程留出空間。
- `steps` 的陣列順序是同一層的執行順序。子流程的最後一個可見葉節點接回父步驟的下一個兄弟。如果父層也走到最後，逐層向上找第一個有下一步的層級。根流程結束時終止。
- 父步驟展開後，父步驟到下一個兄弟保留虛線作為主線摘要。走展開的實線時，經過子步驟再接回下一個兄弟。虛線表示同一段執行的摘要。
- 正常路徑的接回箭頭由 `app/layout.js` 產生。資料只記步驟順序和 `detail` 引用，禁止手填繞線、座標、固定畫布邊界、最大展開層級，或跨層的 `next` 欄位。Phase 05 允許根層 `handoff:true`（人工接續）及末端葉 `revisit`（既有根步驟定位），不得用來假造自動執行迴圈。
- 預設收合。展開時按需讀取子流程。保留平移與縮放，深層子流程可以超出視窗。子流程一律在原畫布出現。
- 條件、例外、回圈、並行或提前返回需要對應語意。現在的箭頭引擎先依 scenario/when 投影，再呈現已選定的線性執行路徑。把未建模的條件或回圈寫在證據或流程說明裡，等有來源支援且引擎能表達時再畫。配置分派、資料讀寫關係、欄位血緣與相關文件放在研究資料。

## 新增母流程

1. 建立 `data/flows/<母流程 ID>.js`，呼叫 `registerData("flows/<母流程 ID>", {...})`。
2. 按實際執行順序填入 `steps`。代表現有流程的那一格只在 `detail` 指向原有流程 ID。例如 `{"id":"confirm","node":"confirm","detail":"confirm"}`。後續兄弟照常放進同一個 `steps` 陣列。
3. 將 `data/graph-root.js` 的 `root` 改成新母流程 ID。保留原流程檔與研究 ID，讓索引重算新的定位路徑。
4. 執行 `python3 tools/reindex.py`。確認展開舊流程時，最後一個可見的子步驟接回新母流程在它後面的步驟。

目前根流程是 `maker-checker`，其 `maker-submit` 指向 `confirm-entry`，`maker-create` 指向 `initialize-entry`，`checker` 指向 `checker`（查找、檢視、認領），`authorize` 指向 `authorize-entry`；各入口依 scenario 互斥選定 API、Mapping、BPM 子流程。根設定的 `review` 是獨立研究檢視入口，無執行箭頭。`confirm` 內的 `boa-auth-002` 繼續引用 `boa-auth-002`。若之後增加更上層流程，可依同樣方式包住 `maker-checker`。一份子流程可被多個步驟引用，搜尋會使用第一個可到達的位置。

## 新增子步驟及證據

- 對現有步驟加上 `detail: "<子流程 ID>"`，再新增該流程檔。之後任何子步驟都可以再加更深的 `detail`。依執行順序修改對應層的 `steps`。
- 每個步驟的 `id` 在同一個 `steps` 陣列內必須唯一。沿用既有 ID。顯示文字可用 `title`／`code` 覆寫；`when` 依情境過濾，`decision` 顯示所選條件值；`node` 用來引用一筆研究資料。純概念步驟至少需要 `title`。
- 新研究 ID 在相同主題的 `nodes` 與 `evidence` 各新增一筆。沿用既有欄位，註明來源版本或檔名與段落、證據類別、已驗證範圍。教學值與執行觀察分開記。原有 `nodes.children` 表示研究上拆解的關係，將其中某個關係畫入主線之前先確認執行順序，再用 `flows.steps` 明確選取。
- `BOA_AUTH_002` 的 BAR 主流程是取交易資料、準備輸入、執行 `AUTHWF2010`。查核決要求、按 Path 分組、逐組保存都在 `AUTHWF2010` 內。由最深子步驟接回母流程代表可見流程的正常接續，中間的函式返回可能已省略。
- 尚無內部步驟證據時保留為可開啟研究說明的葉節點。找到證據後再補 `detail`。技術片段、表格和欄位血緣保留於按需開啟的研究層。

## 逐步操作手冊

先判斷要改哪一種資料。圖上的一格在 `data/flows` 的 `steps` 陣列。該格的說明在 `data/nodes`，來源和限制在 `data/evidence`。同一筆研究可以被多個格子引用。

| 使用者想做什麼 | 請修改 | 完成條件 |
| --- | --- | --- |
| 改名稱 | 在父流程的那一格加或改 `title` | 保留 `id`。只有本圖出現的名稱改變 |
| 新增一格 | 在該層 `steps` 的正確位置插入 `{"id":"check-result","node":"checkResult"}` | `checkResult` 已存在，或已在 `nodes` 和 `evidence` 補齊。前後箭頭依陣列順序接上 |
| 讓一格可以展開 | 建立新的流程檔，並在該格加 `"detail":"新流程 ID"` | 子流程至少有一步。展開後最後一步正確接回 |
| 移動一格 | 把整個步驟物件移到同層的新位置，或另一份流程的 `steps` | 原處只留一份或者明確要在多處重用。檢查目的地 ID 唯一與新順序。保留 `node` 和 `detail` |
| 刪除圖上的一格 | 從該層 `steps` 移除整個步驟物件 | 檢查前後步驟可合法直接接續。留存研究資料，並處理失去最後引用的子流程 |
| 只移除展開內容 | 移除該格的 `detail` | 仍可點開該格的研究說明。處理失去最後引用的子流程 |
| 只改研究來源或限制 | 修改對應主題的 `data/evidence/<主題>.js` | 原有流程順序和層級不需要調整 |

### 檔案範例

以下是格式範例。把流程 ID、步驟名稱和研究 ID 改成已有證據的內容。

```js
registerData("flows/example-review", {
  "title": "覆核流程",
  "steps": [
    {"id": "first", "title": "第一步", "node": "existingResearchA"},
    {"id": "second", "title": "第二步", "node": "existingResearchB"}
  ]
});
```

把 `"detail":"example-review"` 寫到代表覆核的父步驟。檔名是 `data/flows/example-review.js`，註冊 ID 用 `flows/example-review`，父步驟的 `detail` 只填 `example-review`。本例的研究 ID 是示意值，實作時需可在研究索引找到。

### 刪除和移動的安全順序

1. 在索引找到要改的步驟，分清楚這一格的 `id`、研究 `node`、子流程 `detail`。一個步驟 ID 可能出現在不同層。
2. 在專案根目錄搜尋要改的 ID，例如執行 `rg -n -F '"checker-final"' data/flows data/graph-root.js`。移動前先找出來源和目的地；刪除前先看是否有其他引用。
3. 先移除或移動圖上的步驟。只要某份 `detail` 仍能從根流程走到，就保留其檔案。若移除最後的引用且確定要讓它退出畫布，把不可達的流程檔移到 `data/archive/flows/`。若子流程又引用其他流程，逐層確認還有哪些路徑可到達。若某層因此失去所有步驟，移除父節點上的 `detail` 或先補上正確步驟。
4. 只有在明確要刪除研究資料時，才刪對應 `nodes` 與 `evidence` 的兩筆記錄。先查 `flows.steps[].node`、`flows.context`、`nodes.children`、`nodes.related`、`graph-root.references` 和 `lineage.steps`。逐一修改或保留引用有依據的地方。
5. 執行 `python3 tools/reindex.py`。直接修來源檔來處理未知 ID、失效引用、空流程、不可達流程或循環。工具會重產 `flow-index.js` 和 `catalog.js`。

### 用 CodePilot 取證

- 用 CodePilot MCP 的專案知識查找目標服務或編排版本，再核對可取得的 XML、BPMN 或原始碼。把查到的來源、版本和該步驟的適用條件填到 `evidence`。
- 要新增一條箭頭時，先用一句話寫出「在什麼條件下，由哪一步到哪一步」。只有可追溯的順序才填進 `steps`。歷史模型、歷史執行快照和目前部署各自註明。
- 例如 `checker-final` 的順序來自歷史 v187 的 `approvalCompleted=yes` 分支。加入 `BOA_USR_020` 又需要 `exceptionRaised=no`。替代分支留在研究說明，等引擎能表達分支再接入主圖。

## 更新後檢查

- 執行 `python3 tools/reindex.py`，確認沒有重複 ID、失效引用、循環或未掛到根的流程。提交重產的兩份索引。
- 在瀏覽器檢查根流程預設收合。至少展開兩層，確認最深葉節點只接回正確的上一層後續步驟，且收合後由上一層摘要承接。加了母流程時也驗證新的接回線。
- 使用工具列搜尋一個深層節點，確認祖先展開、視圖定位且沒有換頁。資料表、歷史快照與相關參照應從研究層開啟。
