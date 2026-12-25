/**
 * 勝旺居社區圖書租借系統 — 前端環境設定檔
 *
 * 部署上線步驟：
 * 1. 將 gas/Code.gs 貼入 Google Sheet 的 Apps Script 並執行一次 initSheets()。
 * 2. 點選「部署 → 新增部署 → 網頁應用程式」（執行身分：我、存取權限：所有人）。
 * 3. 將產生的「網頁應用程式網址」（https://script.google.com/macros/s/.../exec）
 *    貼到下方 API_BASE_URL 的單引號內並儲存、push 到 GitHub。
 *
 * 若 API_BASE_URL 維持空白，頁面會自動以「單機預覽模式（localStorage）」運作，方便測試介面。
 */
window.SWJ_CONFIG = {
  // 貼上您的 Google Apps Script 網頁應用程式網址（以 /exec 結尾）
  API_BASE_URL: 'https://script.google.com/macros/s/AKfycbyJwTYPSSgxh2Ai0Od_5AWQWrvhGnwwbt_gRItaz9NMgd_3ltZ-F2OtDDsebf3bT-iJhA/exec',

  // 正式上線請維持 false（隱藏所有示範快捷鈕與重置範例資料按鈕）
  DEMO_MODE: false
};
