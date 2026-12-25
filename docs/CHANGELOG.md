# 網站變更紀錄

記錄會影響數據解讀（GA4 事件、效能指標等）的網站行為變更。本檔位於 docs/，不會被發布。

## 2026-10-26

- 3D demo 改為首次互動載入（iflocusOMO、ailocus、sports-marketing 首支 demo）：使用者第一次 scroll／touchstart／pointerdown／wheel／keydown 才載入，載入前顯示海報。PR #102。
  - 之後比較 demo 相關 GA4 事件數時，以這天為分界：此後 demo 事件只來自「有互動過的訪客」，與之前的數字不可直接比較。

## 2026-10-27

- 3D demo 改為首次渲染後淡入，移除保險計時器（iflocusOMO、ailocus、sports-marketing 首支 demo）：互動後 iframe 先保持透明、海報持續顯示，demo 畫出第一個畫面後以 postMessage 通知外層才淡入；不支援 WebGL 時維持顯示海報。
- 首頁數字區改為「300 萬 單次最大推送」，來源：Joseph 2026-10-27 確認此推送量目前仍可達成（含合作夥伴量）。

## 2026-10-28

- FB 嵌入改為接近畫面才載入（corporate-training、iflocusOMO、sports-marketing 的 FB Reel）：頁面載入時不設 src，以 IntersectionObserver 在接近畫面時才載入（rootMargin：corporate-training、iflocusOMO 1200px；sports-marketing 3000px）。corporate-training 首屏不再下載 FB 影片。

## 2026-12-25（PR 開立日；事件實際起算日＝本 PR 合併上線當天，合併時請把日期改成上線日）

- 聯絡表單（contact_us.html，js/main.js）送出成功後送 GA4 事件 `generate_lead`，參數只有 `form_name`（固定 `contact_us`）與 `page_path`（送出當下的頁面路徑）；不帶姓名、電話、信箱、公司、需求內容。
  - 只在 formsubmit 回應 `res.ok` 之後才送；送出失敗、網路中斷不送；送出中重複點擊不會再送出，也不會重複記錄。
  - 頁面沒有 `gtag` 或 `gtag` 出錯時，不影響表單送出。
  - 這天以前 GA4 沒有任何表單送出紀錄；「哪一頁帶來詢問」要從上線日起算，之前的詢問只能看信箱。
  - 本 PR 不改 GA 後台設定；要在報表當成「轉換」看，需另外在 GA 後台把 `generate_lead` 標為重要事件（Joseph 決定）。
