# V5.8 · Auto Playback & Timeline

Play 使用唯一的 `setTimeout` chain；Pause、Stop、Reset、分支等待、UNKNOWN、人工 handoff、End、頁面隱藏及 pagehide 都清除 timer。速度有慢/正常/快三檔。Playback 只重複呼叫同一個 `next()`，不另建第二套路徑解讀。

目前時間軸是可回退的線性 session history，沒有跳至任意 step 控制。頁面背景化時暫停，恢復後不會自動續播。面板顯示模擬步數；時間戳不是交易執行時間。缺少 mapping 的實際行為不由此播放器推斷；待遇到未建模路徑會停在 UNKNOWN。
