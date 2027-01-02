# 更新紀錄

## 尚未發布（Unreleased）

- 更新七語操作指南，分列正式版原始碼與預覽版擴充功能下載。英文改為首頁，繁體中文請見 [README.zh-TW.md](README.zh-TW.md)。
- 重新擷取七語商品頁與設定畫面，補充升級、網址處理、疑難排解及開發說明。

## [1.0.1](https://github.com/7mentori/Shopping-Link-Copier/releases/tag/v1.0.1)（2027-01-01，預覽版）

- 優先保留同一件商品的 HTTPS 網址。網頁指定的標準網址若指向首頁、其他來源或不同商品，改用清理過的當前網址。
- 排除常見的搜尋、分類和商品清單頁，優先擷取主要商品名稱。
- 支援蝦皮中文及編碼商品網址，檢查 Yahoo 舊版商品連結的 `gdid`。
- 更新時保留已關閉的商店來源與網址後空白行設定。
- 新增簡體中文、日文、韓文、法文和西班牙文介面，提供七語圖文指南。
- 新增商品解析、設定遷移、複製流程及語系一致性測試。

**升級提醒**　[預覽版 ZIP](https://github.com/7mentori/Shopping-Link-Copier/releases/download/v1.0.1/Shopping-Link-Copier-v1.0.1.zip) 解壓後第一層就是擴充功能。請在原本含有 `manifest.json` 的目錄更新檔案，並在 Chrome 重新載入。先移除擴充功能可能造成設定遺失。

**驗證範圍**　十站都有模擬解析測試。七語截圖來自 Chrome 的特力屋商品頁，其他網站仍待逐站確認。分享特定規格時，請開啟清理後的連結確認顏色或尺寸。

## [1.0.0](https://github.com/7mentori/Shopping-Link-Copier/releases/tag/v1.0.0)（2026-11-26，正式版）

首次正式公開。[原始碼 ZIP](https://github.com/7mentori/Shopping-Link-Copier/releases/download/v1.0.0/Shopping-Link-Copier-v1.0.0-source.zip) 解壓後，請載入內含 `manifest.json` 的 `Shopping-Link-Copier` 子目錄。

- 支援 PChome 24h、momo、蝦皮、Yahoo 購物中心、博客來、誠品線上、東森購物、Coupang 酷澎、特力屋及露天拍賣，共 10 個購物網站。
- 一鍵複製商品標題及清理後的商品網址。
- 自動移除追蹤參數，保留必要的商品識別資訊。
- 支援在商品標題前加上商店來源，預設開啟。
- 支援在網址後增加空白行，預設開啟。
- 提供 Chrome 工具列圖示及網頁浮動按鈕兩種複製方式。
- 支援浮動按鈕開關、拖曳及位置記憶。
- 支援各網站獨立啟用或停用。
- 支援複製成功提示及顯示時間設定。
- 介面依 Chrome 語言自動切換繁體中文或英文。
- 完成所有支援網站的實際 Chrome 商品頁驗收。
