# V5.2 · Canvas Highlight & Follow

已執行節點增加 ✓ 標記，目前節點以深色外框強調。原 BFF/BAR/Admin/Activiti 色彩仍由既有節點 CSS 控制，執行狀態使用外框及徽章，不覆蓋系統色彩。未選分支照常由原有 layout 以淡色保留。

「跟隨目前步驟」預設開啟。推進前會依 occurrence 自動展開祖先 detail flow，再呼叫 `canvas.show(node, false)`；只平移到目前節點、不改 zoom、不搶焦點。關閉 follow 後可自行平移探索，執行游標仍更新。

目前 reduced-motion 沒有額外動畫；Highlight 使用靜態 CSS outline。深層節點若因未建模分支不在畫面中，執行會停下，不建立虛構路徑。
