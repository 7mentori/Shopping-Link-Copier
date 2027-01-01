# Manual Test Plan — Shopping Link Copier 1.0.1 (Pre-release)

## Historical checks (not v1.0.1 sign-off)
- [x] PChome 24h — user-confirmed PASS
- [x] momo `/product/{id}` — user-confirmed PASS
- [x] Books.com.tw — user-confirmed PASS
- [x] Eslite Online — user-confirmed PASS

## Regression tests for 1.0.1
- [ ] momo TP store URL: title, product recognition, path-only clean URL
- [ ] Shopee: title and canonical numeric `/product/{shopId}/{itemId}` URL
- [ ] Yahoo Shopping: product title, preserve only `gdid`
- [ ] ETMall: product title and path-only URL
- [ ] Coupang: product recognition, title and path-only URL
- [ ] TRPLUS: product recognition, title and path-only URL
- [ ] Optional trailing blank lines: default on; when on, clipboard ends with `\n\n`
- [ ] Recheck PChome, momo, Shopee, Yahoo, Books.com.tw, Eslite, ETMall, Coupang, TRPLUS, and Ruten after update

## Product resolution and upgrade checks
- [ ] Search and category pages with recommended products show no button. Toolbar copying leaves the clipboard unchanged.
- [ ] Canonical links to home, a different product, another host, or HTTP fall back to the current clean product URL.
- [ ] Shopee product names containing Chinese characters resolve to the correct shop and item IDs.
- [ ] Yahoo gdsale.asp without a single valid gdid is rejected. Confirm valid gdid and /item/ links still work.
- [ ] Upgrade with both format flags off, a disabled site and a custom button position. Verify all settings survive.

Run `node --test tests/test-*.js` from the repository root. The suite checks all seven locales and uses simulated pages and Chrome APIs. In Chrome, check the localized button tooltip, confirmation, options and site switches with each UI language.

## Per-site manual checks
1. Open the exact sample product page.
2. Confirm floating button appears.
3. Click floating button and paste into a plain-text editor.
4. Confirm product title is not a seller name, category, or variant label.
5. Confirm URL opens the same product and tracking parameters are removed.
6. Click toolbar extension icon and repeat.
7. Confirm category/search pages do not show the floating button.


## 複製格式與露天拍賣驗收
- Ruten: `https://www.ruten.com.tw/item/22543230235382/` should resolve to the provided product title and clean `/item/22543230235382/` URL.
- Store source prefix: enabled by default; output starts with `[商店名稱] 商品標題`.
- Append blank lines: enabled by default; output ends with two newline characters after the URL.
- Both settings can be independently disabled in Options.
