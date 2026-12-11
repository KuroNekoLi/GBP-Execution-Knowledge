# 共用服務節點（Canonical Shared Node）

## 視覺模型與執行模型分離

技術畫布只畫一張服務定義卡。原呼叫 occurrence 不再有額外卡片或虛線呼叫參照；所有原本指向 occurrence 的入線直接接到 canonical 卡，出線則接各自的原始後續節點。圖中因此可能出現視覺循環，不能拿合併後畫布當作 BPMN runtime。GraphLayout 先建立 logicalNodes/logicalEdges，再產生 visual projection；每條合併邊保存原 occurrence from/to、條件及淡化狀態。V5 Session、Call Stack、History、Gateway 與 Step Into/Over/Out 使用原始 flow 資料，絕不使用合併視覺圖推演。

graph-root.sharedServices 記錄研究定義、實作參照及明確允許的 callerNodes。flow step.shared 宣告歸屬；不可依名稱自動去重。相同 detail flow 中同時可見的對應節點視覺去重並保留 occurrence aliases；不同上下文子流程不得任意合併。共用定義可展開實作摘要，既有細節依呼叫上下文展開。Inspector 列出全部已建模呼叫位置、可見的前置／接續、原有細節連結。選擇 occurrence 高亮對應入線及出線。原 317 深連結仍可使用；@shared/<id> 及其實作參照亦可定位。灰色實作參照虛線與藍色收合 API 呼叫虛線均不屬執行順序。

## 共用範圍

| Service ID | 已建模 occurrence | 證據與限制 |
|---|---:|---|
| BOA_AUTH_001 | 4 | 6126 / process_bar_023 |
| BOA_AUTH_002 | 4 | POST /authorization/insertIntoAuthQueue、6122 / process_BAR_011、AUTHWF2010；沿用原詳細子流程 |
| BOA_EJ_001 | 4 | FetchTransactionFromEjRqTransformer / POST /ej/detail/view、6115 / EJ7000、FetchTransactionFromEjRsTransformer |
| BOA_EJ_006 | 6 | service_bancsone_ej_auth.xml Java bean prepareTransactionDetailModel.prepare，不是 BAR REST |
| BOA_BPM_008 | 5 | 6099 / process_bar_018；WFMSRV0022；保留 Send Back 的個別 User BPM 目的地 |
| BOA_BPM_009 | 2 | 6101 / process_bar_020；不完成 Task |

BOA_BPM_008_v2 不併入 V1；Authorize V2 的 EJ001/EJ006 僅共用已保存的同名 BFF Service Binding 參照，下游部署與副作用未另行驗證。來源：source-inspection/service_bancsone_ej_auth.xml、bar-decompiled-9.8.2.6/process_business_arch_rest.xml、保存 BPMN、v2BarRouting/既有知識庫。所有內容均是靜態研究，不能推定不同呼叫有相同參數、核決結果或 runtime trace。

## 驗收

102 路由情境逐一驗證：原始執行位置與邊不變、每種服務定義唯一、原呼叫卡消失、每條入線/出線仍有 occurrence 對照；AUTH002 相同子圖視覺去重，V2 Navigate 獨立。44 組 Chrome 全展開幾何、317 深連結、共用定義定位、V5 Debugger、手機尺寸回歸。合併跨 API 的連線可能較長，尚未作整體圖布局最佳化。未修改 Oracle。


## 收合 API 入口與主線箭頭修正（2026-12-04）

只展開 Initialize 時，仍依已驗證且符合目前 API 版本情境的 flow-index 呼叫位置，從收合的 Confirm／Authorize 等最近可見上層卡片，繪製藍色虛線至已存在的共用服務定義。卡片列出已展開呼叫數與收合來源 API（例如 Confirm 6038）；Inspector 可定位實際呼叫位置。展開該來源後，摘要虛線由原始前置節點的真實視覺入線取代；不新增第二張服務卡。不因摘要線推定當前交易執行此服務。全部收合時保持原精簡主線，不強制展開共用服務。

同欄向下且無障礙的原主線優先使用直接 bottom-to-top 路由，不因共用節點而強制繞側面。AUTH001 → Initialize EJ003 在 AUTH001 收合、展開、Confirm 展開時均保持垂直箭頭。102 組情境驗證收合 Confirm 版本及摘要邊替換；Chrome 重現原截圖操作並檢查 SVG 路徑及視覺截圖。跨 API 長距離連線仍可能超出當前視窗，非全局布局最佳化。


## 六個服務的來源導航驗收

共用卡下方直接列出目前版本組合中已知的呼叫來源（例如 Initialize 100000、Confirm 100030、Authorize 6039）。實線按鈕表示已展開的 occurrence，虛線按鈕表示收合來源；點選即定位／展開該 occurrence 並高亮其對應入線與出線，不建立新的服務卡，也不執行交易。卡片數量顯示「已展開 / 此版本組合已建模呼叫數」，非 runtime 呼叫次數。分支淡化依既有情境保留。

專項測試涵蓋 AUTH002、EJ001、EJ006、BPM008、BPM009：各自先開啟一個 API 呼叫，驗證其他收合來源按鈕與入線；點選另一來源後，摘要線由實際入線替換、唯一服務卡及原本出線不變。102 情境的單 API 展開投影均比對版本正確的 flow-index，驗證所有六個服務的收合呼叫覆蓋；不把收合摘要邊加入 logicalEdges。44 組全展開幾何、317 深連結、V5、393/320px 與 Chrome 截圖驗收通過。五張實際截圖在 /tmp/gbp-shared-five；未入版控。

限制：跨 API 連線仍可能跨越當前視窗；來源按鈕是導航輔助而非新增流程節點。BPM008_v2 不與 V1 合併。完整 runtime 與未驗證 binding 不由靜態共用投影推定。
