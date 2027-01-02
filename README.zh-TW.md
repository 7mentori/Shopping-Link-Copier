<p align="center">
  <a href="README.md">English</a> · <strong>繁體中文</strong> · <a href="docs/README.zh_CN.md">简体中文</a> · <a href="docs/README.ja.md">日本語</a> · <a href="docs/README.ko.md">한국어</a> · <a href="docs/README.fr.md">Français</a> · <a href="docs/README.es.md">Español</a>
</p>

<p align="center">
  <img src="icons/icon128.png" width="72" alt="Shopping Link Copier 圖示">
</p>

<h1 align="center">Shopping Link Copier</h1>

<p align="center">
  一鍵複製台灣 10 個購物網站的商品名稱與乾淨網址，貼到聊天、購物清單或比價筆記裡。
</p>

<p align="center">
  <a href="https://github.com/7mentori/Shopping-Link-Copier/releases/latest"><img src="https://img.shields.io/github/v/release/7mentori/Shopping-Link-Copier?label=stable&amp;color=16765A" alt="最新正式版"></a>
  <a href="https://github.com/7mentori/Shopping-Link-Copier/releases"><img src="https://img.shields.io/github/v/release/7mentori/Shopping-Link-Copier?include_prereleases&amp;label=preview&amp;color=315BC4" alt="含預覽版的最新版本"></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/7mentori/Shopping-Link-Copier?color=555D6D" alt="授權 MIT"></a>
</p>

<p align="center">
  <a href="https://github.com/7mentori/Shopping-Link-Copier/releases/download/v1.0.1/Shopping-Link-Copier-v1.0.1.zip"><strong>預覽版 v1.0.1 · 擴充功能 ZIP</strong></a> &nbsp;·&nbsp; <a href="https://github.com/7mentori/Shopping-Link-Copier/releases/download/v1.0.0/Shopping-Link-Copier-v1.0.0-source.zip"><strong>正式版 v1.0.0 · 原始碼 ZIP</strong></a><br>
  <a href="https://github.com/7mentori/Shopping-Link-Copier/releases/tag/v1.0.1">版本說明 · v1.0.1</a> &nbsp;·&nbsp; <a href="https://github.com/7mentori/Shopping-Link-Copier/releases">全部版本</a>
</p>

![特力屋商品頁的浮動複製按鈕與「已複製商品標題與網址」提示](docs/screenshots/chrome-copy-zh-tw.png)

*Chrome 實拍 · 在特力屋把複製按鈕拖到商品名稱旁，點一下，右下角就會顯示成功提示。 本頁截圖取自預覽版。*

[安裝](#安裝) · [複製](#複製) · [設定](#設定) · [網站](#網站) · [常見問題](#常見問題) · [開發](#開發) · [更新紀錄](#更新紀錄)

## 安裝

適用於 Windows、macOS 或 Linux 的桌面版 Chrome 102 以上版本。各種處理器架構共用同一份 ZIP，無須編譯或註冊帳號。

1. 擇一下載並解壓縮到固定位置。正式版請進入 `Shopping-Link-Copier` 子資料夾，預覽版的 `manifest.json` 就在解壓縮後的第一層。
2. 在 Chrome 開啟 `chrome://extensions`，打開右上角的 **開發人員模式**。
3. 按 **載入未封裝項目**，選取直接包含 `manifest.json` 的資料夾。重新整理已開啟的商品頁。

> 升級時，請在原資料夾更新擴充功能檔案，再到 Chrome 按「重新載入」。為保留設定，請勿先移除擴充功能。

## 複製

開啟單一商品頁，點右側的**浮動按鈕**或 Chrome 工具列上的**擴充功能圖示**。接著到筆記或訊息視窗貼上。若工具列沒有圖示，可從 Chrome 的擴充功能選單釘選。

### 實際貼上結果

這是上圖的特力屋商品。原連結中的 `?utm_source=readme` 已移除，商品編號 `014384440` 則完整保留。

```text
[特力屋] 泰國DKW 提把收納籃 沉穩灰 L
https://www.trplus.com.tw/p/014384440
```

按住浮動按鈕拖曳即可換位置。下圖把按鈕移到了商品標題旁，位置會自動記住。

![拖曳後的複製按鈕位於商品標題與愛心圖示之間](docs/screenshots/chrome-drag.png)

## 設定

在 Chrome 的擴充功能選單開啟本擴充功能的**選項**。變更會自動儲存。

| 設定 | 預設值 | 可以調整的內容 |
| --- | --- | --- |
| 浮動按鈕 | 開啟 | 隱藏或恢復預設位置。隱藏後仍可從工具列複製。 |
| 商店來源 | 開啟 | 在商品名前加上方括號標示的商店名稱。 |
| 網址後空白行 | 開啟 | 在網址後加兩個換行，讓連續貼上的商品分開。 |
| 成功提示 | 2 秒 | 關閉提示，或選擇 1、2、3、5 秒。 |
| 支援網站 | 全部開啟 | 逐站開關。停用後，兩種複製方式都會停用。 |

<details>
<summary>查看完整設定畫面</summary>

![繁體中文設定頁，包含複製格式預覽與十個網站的獨立開關](docs/screenshots/chrome-settings-zh-tw.png)

</details>

## 網站

PChome 24h 購物 · momo 購物網 · 蝦皮購物 · Yahoo 購物中心 · 博客來<br>
誠品線上 · 東森購物 · Coupang 酷澎 · 特力屋 · 露天拍賣

介面會依 Chrome 語言切換，提供繁中、簡中、英文、日文、韓文、法文和西班牙文，其他語言使用英文。複製時保留商品原名。

## 常見問題

### 為什麼沒看到按鈕，或複製到錯誤的標題？

搜尋與分類頁不適用。若沒看到按鈕，請確認網站和浮動按鈕已啟用，並等待商品頁載入。網站改版、登入或驗證頁可能影響辨識。分享特定規格前，請用清理後的連結確認顏色或尺寸。

### 可以只複製商品名稱和網址嗎？

關閉商店來源即可，商品名稱和網址仍會分成兩行。如果想把下一件商品緊接在網址下方，也可以關閉網址後的空白行。

### 追蹤參數和商品編號會怎麼處理？

擴充功能會移除常見追蹤參數。預覽版會將蝦皮商品連結整理成 `/product/{shopId}/{itemId}`，並檢查 Yahoo 的 `gdsale.asp` 網址是否有有效的 `gdid`。若網頁指定的標準網址指向其他商品，會改用目前商品的網址。

### 隱私與使用限制

擴充功能在瀏覽器內解析商品，設定保存在本機，不會把商品資料傳送到外部服務。剪貼簿權限僅限寫入。

## 開發

工具列會呼叫 `background/` 的服務工作程式。兩種按鈕都透過 `content/` 複製。`core/` 負責辨識頁面，搭配 `parsers/` 的各站解析模組檢查商品名稱與網址。`options/` 使用 `chrome.storage.local` 儲存設定。

測試環境使用 Node.js 24。直接載入原始碼即可，無須建置。在專案根目錄用 Node.js 執行下列指令。自動測試使用模擬頁面與 Chrome API，實站檢查請參考[測試計畫](TEST_PLAN.md)。

```bash
node --test tests/test-*.js
```

## 更新紀錄

**[v1.0.1 · 預覽版](https://github.com/7mentori/Shopping-Link-Copier/releases/tag/v1.0.1)** · 2027-01-01<br>
加強商品連結驗證，改善蝦皮及 Yahoo 辨識，介面擴充到七種語言。升級時會保留已關閉的複製選項。

**[v1.0.0 · 正式版](https://github.com/7mentori/Shopping-Link-Copier/releases/tag/v1.0.0)** · 2026-11-26<br>
首版支援十個購物網站、兩種複製方式及繁體中文和英文介面。

[完整更新紀錄](CHANGELOG.md) · [全部版本](https://github.com/7mentori/Shopping-Link-Copier/releases)

---

作者 · [7mentori](https://github.com/7mentori)　/　授權 · [MIT](LICENSE)
