# V5.6 · Input / Output Inspector

Input 與 Output 分頁讀取目前節點既有 evidence 的 `inp`/`out`。內容以純文字呈現並安全跳脫 HTML。空值、缺證據或只有節點名稱時顯示 UNKNOWN，不合成 JSON、不產生客戶資料，也不把流程箭頭解讀為 payload 傳遞證據。

Evidence 分頁顯示來源、資料類型與註記。讀者可以回到既有 node/evidence 記錄檢查 URI、OP、Service 與 DB 相關資料。若需逐節點連接 Output→Input，需先在 evidence 中建立來源可追溯的欄位/轉換關係；本版沒有足夠證據可宣稱已完成 BOA_EJ_006/001、AUTH001/002/003/008/010、BPM007/008/009 等全鏈 payload。
