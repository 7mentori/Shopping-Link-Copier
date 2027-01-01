<h1 align="center"><img src="../icons/icon48.png" width="34" alt=""> Shopping Link Copier</h1>

[繁體中文](../README.md) · **English** · [简体中文](README.zh_CN.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Français](README.fr.md) · [Español](README.es.md)

Copy a product name and a clean link in one click. Paste them into notes or chat from 10 shopping sites in Taiwan.

**[Download pre-release · v1.0.1 ZIP](https://github.com/7mentori/Shopping-Link-Copier/releases/download/v1.0.1/Shopping-Link-Copier-v1.0.1.zip)**　·　[Latest stable release](https://github.com/7mentori/Shopping-Link-Copier/releases/latest)　·　[Changelog](../CHANGELOG.md)　·　[MIT](../LICENSE)

![TRPLUS product page with the floating copy button and an English copy confirmation on the right](images/en/copy.png)

### What gets pasted

This is the item in the screenshot. The extension removed `?utm_source=readme` and kept the product ID `014384440`.

```text
[特力屋] 泰國DKW 提把收納籃 沉穩灰 L
https://www.trplus.com.tw/p/014384440
```

## Install in Chrome 102+

1. Download the pre-release ZIP above. Extract it to a folder you plan to keep.
2. Open `chrome://extensions` in Chrome and turn on **Developer mode**.
3. Click **Load unpacked** and select the folder containing `manifest.json`. Refresh any open product tabs.

## Copy and move the button

Open a single product page. Click the **floating button** on the right or the **extension icon** in the Chrome toolbar, then paste into a note or message. You can pin the icon from Chrome’s Extensions menu.

Drag the button to move it. Its position is saved automatically. Here it sits next to the product title.

![Copy button moved between the product title and the heart icon](images/zh_TW/position.png)

## Customize the output

Open the extension’s **Options** from Chrome’s Extensions menu. Changes are saved automatically.

| Setting | Default | What it does |
| --- | --- | --- |
| Floating button | On | Hide it or reset its position. The toolbar still works when the button is hidden. |
| Store name | On | Prefix the title with the store name in brackets. |
| Blank line | On | Add two line breaks after the URL to separate consecutive items. |
| Confirmation | 2 seconds | Turn it off or choose 1, 2, 3 or 5 seconds. |
| Supported sites | All on | Switch off a site to disable both copy methods there. |

<details>
<summary>View the full settings screen</summary>

![English options page with the copy format preview and individual switches for ten stores](images/en/settings.png)

</details>

## Supported sites

PChome 24h · momo · Shopee Taiwan · Yahoo Shopping Taiwan · Books.com.tw<br>
Eslite Online · ETMall · Coupang Taiwan · TRPLUS · Ruten

The interface follows Chrome’s language and supports English, Traditional and Simplified Chinese, Japanese, Korean, French and Spanish. Other languages fall back to English. Product names stay in their original language.

## Privacy and limitations

The extension processes product details in the browser and saves settings locally. It sends no product data to an external service and requests clipboard write permission only.

Use a product page instead of a list of search results or a category. If the button is missing, check the site and floating button switches, then let the page finish loading. Layout changes, sign-in screens and verification pages can affect detection. Reopen a cleaned link to check the color or size before sharing a specific variant.

## Development and tests

Load the source directly without a build step. Run the following from the repository root with Node.js. The automated checks simulate pages and Chrome APIs. For live checks, see the [test plan](../TEST_PLAN.md).

```bash
node --test tests/test-*.js
```
