<p align="center">
  <strong>English</strong> · <a href="README.zh-TW.md">繁體中文</a> · <a href="docs/README.zh_CN.md">简体中文</a> · <a href="docs/README.ja.md">日本語</a> · <a href="docs/README.ko.md">한국어</a> · <a href="docs/README.fr.md">Français</a> · <a href="docs/README.es.md">Español</a>
</p>

<p align="center">
  <img src="icons/icon128.png" width="72" alt="Shopping Link Copier logo">
</p>

<h1 align="center">Shopping Link Copier</h1>

<p align="center">
  Copy the product name and a clean link from 10 Taiwanese stores. Paste both into a chat, a shopping list or a price comparison.
</p>

<p align="center">
  <a href="https://github.com/7mentori/Shopping-Link-Copier/releases/latest"><img src="https://img.shields.io/github/v/release/7mentori/Shopping-Link-Copier?label=stable&amp;color=16765A" alt="Stable release"></a>
  <a href="https://github.com/7mentori/Shopping-Link-Copier/releases"><img src="https://img.shields.io/github/v/release/7mentori/Shopping-Link-Copier?include_prereleases&amp;label=preview&amp;color=315BC4" alt="Latest version including pre-releases"></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/7mentori/Shopping-Link-Copier?color=555D6D" alt="License MIT"></a>
</p>

<p align="center">
  <a href="https://github.com/7mentori/Shopping-Link-Copier/releases/download/v1.0.1/Shopping-Link-Copier-v1.0.1.zip"><strong>Pre-release v1.0.1 · Extension ZIP</strong></a> &nbsp;·&nbsp; <a href="https://github.com/7mentori/Shopping-Link-Copier/releases/download/v1.0.0/Shopping-Link-Copier-v1.0.0-source.zip"><strong>Stable v1.0.0 · Source ZIP</strong></a><br>
  <a href="https://github.com/7mentori/Shopping-Link-Copier/releases/tag/v1.0.1">Release notes · v1.0.1</a> &nbsp;·&nbsp; <a href="https://github.com/7mentori/Shopping-Link-Copier/releases">All releases</a>
</p>

![TRPLUS product page with the floating copy button beside the product title and a confirmation at bottom right](docs/screenshots/chrome-copy-en.png)

*TRPLUS in Chrome · Drag the copy button next to the product title and click it. The confirmation appears at bottom right. The screenshots show the pre-release.*

[Install](#install) · [Copy](#copy) · [Options](#options) · [Stores](#stores) · [FAQ](#faq) · [Development](#development) · [Changes](#changes)

## Install

Use desktop Chrome 102 or later on Windows, macOS or Linux. The same ZIP works across CPU architectures. No build or account is needed.

1. Extract **one** ZIP to a permanent folder. The stable source ZIP has a `Shopping-Link-Copier` subfolder. The preview has `manifest.json` at the top level.
2. Open `chrome://extensions` in Chrome and turn on **Developer mode**.
3. Click **Load unpacked** and select the folder containing `manifest.json`. Refresh any open product tabs.

> Upgrading? Replace the extension files in the same folder and click **Reload** in Chrome. Keep the extension installed to retain its settings.

## Copy

Open a single product page. Click the **floating button** on the right or the **extension icon** in the Chrome toolbar, then paste into a note or message. You can pin the icon from Chrome’s Extensions menu.

### What gets pasted

This is the item in the screenshot. The extension removed `?utm_source=readme` and kept the product ID `014384440`.

```text
[特力屋] 泰國DKW 提把收納籃 沉穩灰 L
https://www.trplus.com.tw/p/014384440
```

Drag the button to move it. Its position is saved automatically. Here it sits next to the product title.

![Copy button moved between the product title and the heart icon](docs/screenshots/chrome-drag.png)

## Options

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

![English options page with the copy format preview and individual switches for ten stores](docs/screenshots/chrome-settings-en.png)

</details>

## Stores

PChome 24h · momo · Shopee Taiwan · Yahoo Shopping Taiwan · Books.com.tw<br>
Eslite Online · ETMall · Coupang Taiwan · TRPLUS · Ruten

The interface follows Chrome’s language and supports English, Traditional and Simplified Chinese, Japanese, Korean, French and Spanish. Other languages fall back to English. Product names stay in their original language.

## FAQ

### Why is the button missing, or the title wrong?

Use a product page instead of a list of search results or a category. If the button is missing, check the site and floating button switches, then let the page finish loading. Layout changes, sign-in screens and verification pages can affect detection. Reopen a cleaned link to check the color or size before sharing a specific variant.

### Can I copy without the store name?

Turn off the store prefix. The title and link stay on separate lines. To put the next item directly below the link, turn off the blank line too.

### What happens to tracking and product IDs?

The extension removes common tracking parameters. The preview turns Shopee links into `/product/{shopId}/{itemId}` and checks `gdid` on Yahoo’s `gdsale.asp` pages. It falls back to the current product URL if the canonical link points elsewhere.

### Privacy and limitations

The extension processes product details in the browser and saves settings locally. It sends no product data to an external service and can write to the clipboard without reading it.

## Development

The toolbar calls the service worker in `background/`. Both buttons use `content/` to copy. The modules in `core/` detect the page and validate the title and URL with a site adapter in `parsers/`. Preferences in `options/` use `chrome.storage.local`.

Tested with Node.js 24. Load the source directly without a build step. Run the following from the repository root with Node.js. The automated checks simulate pages and Chrome APIs. For live checks, see the [test plan](TEST_PLAN.md).

```bash
node --test tests/test-*.js
```

## Changes

**[v1.0.1 · Pre-release](https://github.com/7mentori/Shopping-Link-Copier/releases/tag/v1.0.1)** · 2027-01-01<br>
Safer product links, better handling of Shopee and Yahoo, and seven interface languages. Previously disabled copy options stay off after an update.

**[v1.0.0 · Stable](https://github.com/7mentori/Shopping-Link-Copier/releases/tag/v1.0.0)** · 2026-11-26<br>
Ten shopping sites, two copy buttons and English and Traditional Chinese interfaces.

[Full changelog](CHANGELOG.md) · [All releases](https://github.com/7mentori/Shopping-Link-Copier/releases)

---

Author · [7mentori](https://github.com/7mentori)　/　License · [MIT](LICENSE)
