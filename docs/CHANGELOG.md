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

## BrandDrop 移出主選單、申請表單改為直接寄出（以 PR 合併日為準）

- 主選單與首頁不再放 BrandDrop，頁面、網址、頁尾連結保留。之後 BrandDrop 頁的瀏覽數不可直接與之前比較。
- `branddrop-start.html` 送出後由 formsubmit 寄到 sales@iflocus.com，伺服器確認收到才顯示「收到了」，並送 GA4 事件 `generate_lead`（`form_name: branddrop`，不帶填寫內容）。

## 「我們的 App 與社群」加進主選單（以 PR 合併日為準）

- 主選單（電腦與手機）在「關於我們」後面新增「我們的 App 與社群」，連到 `our-apps.html`；頁尾入口保留。之後這頁的瀏覽數不可直接與之前比較。

## 六個案例列表頁併進案例分享（以 PR 合併日為準）

- case-product、case-promo、case-event、case-omo、case-member、case-survey 併進 `case-studies.html`，舊網址改為轉址頁（不載入 GA）。之後這六頁不再有瀏覽數，案例分享頁的瀏覽數不可直接與之前比較。

## 2026-12-25 聯絡表單送出統計

- 聯絡表單（contact_us.html，js/main.js）送出成功後送 GA4 事件 `generate_lead`，參數只有 `form_name`（固定 `contact_us`）與 `page_path`（送出當下的頁面路徑）；不帶姓名、電話、信箱、公司、需求內容。
  - 只在 formsubmit 回覆 `success` 為 true 之後才送；送出失敗、網路中斷不送；送出中重複點擊不會再送出，也不會重複記錄。
  - 頁面沒有 `gtag` 或 `gtag` 出錯時，不影響表單送出。
  - 這天以前 GA4 沒有任何表單送出紀錄；「哪一頁帶來詢問」要從上線日起算，之前的詢問只能看信箱。
  - 本 PR 不改 GA 後台設定；要在報表當成「轉換」看，需另外在 GA 後台把 `generate_lead` 標為重要事件（Joseph 決定）。
