# 建置報告 — Shopping Link Copier

## 1.0.1 預覽版

- 使用 Chrome 159 的獨立測試設定檔載入未封裝擴充功能。七種介面語言均在特力屋商品頁實測浮動按鈕、成功提示、貼上結果與拖曳位置儲存，並確認設定頁顯示十個網站開關。
- 圖文指南採用實際商品頁。測試在商品網址加上 `?utm_source=readme`，貼上結果保留商品編號 `014384440` 並移除該參數。
- 使用 Node.js 24 執行 `node --test tests/test-*.js`。九支測試涵蓋網址、商品辨識、標題、語系、設定遷移與模擬複製流程。
- 十站均有模擬商品解析測試。此版本尚未逐站完成兩種複製入口的實際 Chrome 驗收。
- 安裝用 ZIP 根目錄含 `manifest.json`、執行所需的程式、語系、圖示與授權檔，不含測試及 README 截圖。

# 1.0.0 正式版紀錄

## 正式版本內容

- 收錄 10 個購物網站的商品頁辨識、標題擷取及網址清理功能。
- 提供工具列圖示與網頁浮動按鈕兩種複製方式，不提供快捷鍵。
- 商店來源標示及複製後空白行預設開啟，且可分別設定。
- 支援繁體中文及英文介面，依 Chrome 語言自動切換。

## 實際驗收結果

以下網站均由使用者使用 Chrome 實際測試通過：

- PChome 24h
- momo 購物網
- 蝦皮購物
- Yahoo 購物中心
- 博客來
- 誠品線上
- 東森購物
- Coupang 酷澎
- 特力屋
- 露天拍賣

## 自動測試

- `node tests/test-url-normalizer.js`
- `node tests/test-momo-title.js`
- `node tests/test-momo-site-detection.js`
- `node tests/test-metadata-titles.js`
- `node tests/test-ruten-site-detection.js`
- `node tests/test-ruten-title.js`
- JavaScript 語法檢查
- Manifest 與語系 JSON 格式檢查

自動測試與實際網站驗收是不同層次的檢查；購物網站未來若調整頁面結構，仍可能需要更新對應 Parser。
