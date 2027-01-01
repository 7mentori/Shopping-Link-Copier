<h1 align="center"><img src="icons/icon48.png" width="34" alt=""> Shopping Link Copier · 購物連結複製器</h1>

**繁體中文** · [English](docs/README.en.md) · [简体中文](docs/README.zh_CN.md) · [日本語](docs/README.ja.md) · [한국어](docs/README.ko.md) · [Français](docs/README.fr.md) · [Español](docs/README.es.md)

在台灣 10 個購物網站，一鍵複製商品名稱與清理過的網址，貼到筆記或聊天裡。

**[下載預覽版 · v1.0.1 ZIP](https://github.com/7mentori/Shopping-Link-Copier/releases/download/v1.0.1/Shopping-Link-Copier-v1.0.1.zip)**　·　[最新正式版](https://github.com/7mentori/Shopping-Link-Copier/releases/latest)　·　[更新紀錄](CHANGELOG.md)　·　[MIT](LICENSE)

![特力屋商品頁右側的浮動複製按鈕與「已複製商品標題與網址」提示](docs/images/zh_TW/copy.png)

### 實際貼上結果

這是上圖的特力屋商品。原連結中的 `?utm_source=readme` 已移除，商品編號 `014384440` 則完整保留。

```text
[特力屋] 泰國DKW 提把收納籃 沉穩灰 L
https://www.trplus.com.tw/p/014384440
```

## 安裝到 Chrome 102+

1. 下載上方的預覽版 ZIP，解壓縮到要長期保留的資料夾。
2. 在 Chrome 開啟 `chrome://extensions`，打開右上角的 **開發人員模式**。
3. 按 **載入未封裝項目**，選取直接包含 `manifest.json` 的資料夾。重新整理已開啟的商品頁。

## 複製與調整位置

開啟單一商品頁，點右側的**浮動按鈕**或 Chrome 工具列上的**擴充功能圖示**。接著到筆記或訊息視窗貼上。若工具列沒有圖示，可從 Chrome 的擴充功能選單釘選。

按住浮動按鈕拖曳即可換位置。下圖把按鈕移到了商品標題旁，位置會自動記住。

![拖曳後的複製按鈕位於商品標題與愛心圖示之間](docs/images/zh_TW/position.png)

## 自訂複製格式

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

![繁體中文設定頁，包含複製格式預覽與十個網站的獨立開關](docs/images/zh_TW/settings.png)

</details>

## 支援網站

PChome 24h 購物 · momo 購物網 · 蝦皮購物 · Yahoo 購物中心 · 博客來<br>
誠品線上 · 東森購物 · Coupang 酷澎 · 特力屋 · 露天拍賣

介面會依 Chrome 語言切換，提供繁中、簡中、英文、日文、韓文、法文和西班牙文，其他語言使用英文。複製時保留商品原名。

## 隱私與使用限制

擴充功能在瀏覽器內解析商品，設定保存在本機，不會把商品資料傳送到外部服務。剪貼簿權限僅限寫入。

搜尋與分類頁不適用。若沒看到按鈕，請確認網站和浮動按鈕已啟用，並等待商品頁載入。網站改版、登入或驗證頁可能影響辨識。分享特定規格前，請用清理後的連結確認顏色或尺寸。

## 開發與測試

直接載入原始碼即可，無須建置。在專案根目錄用 Node.js 執行下列指令。自動測試使用模擬頁面與 Chrome API，實站檢查請參考[測試計畫](TEST_PLAN.md)。

```bash
node --test tests/test-*.js
```
