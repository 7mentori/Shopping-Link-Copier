const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const manifest = require("../manifest.json");

const scripts = manifest.content_scripts[0].js.filter(f => f !== "content/content.js")
  .map(f => new vm.Script(fs.readFileSync(path.join(__dirname, "..", f), "utf8"), { filename: f }));

function resolve(href, { canonical, ld, product } = {}) {
  const elements = {
    'link[rel="canonical"]': canonical && { href: canonical },
    'meta[property="og:type"]': product && { content: "product" },
    h1: { textContent: "Example Product" }
  };
  const document = {
    title: "Example Product",
    querySelector: key => elements[key] || null,
    querySelectorAll: () => ld ? [{ textContent: JSON.stringify(ld) }] : []
  };
  const ctx = vm.createContext({ URL, URLSearchParams, location: new URL(href), document });
  for (const script of scripts) script.runInContext(ctx);
  return ctx.SLC.resolveProduct();
}

const pages = {
  pchome: "https://24h.pchome.com.tw/prod/ABC-123",
  momo: "https://www.momoshop.com.tw/product/123",
  shopee: "https://shopee.tw/product/123/456",
  yahoo: "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=p123",
  books: "https://www.books.com.tw/products/123",
  eslite: "https://www.eslite.com/product/123",
  etmall: "https://www.etmall.com.tw/i/123",
  coupang: "https://www.tw.coupang.com/products/123",
  trplus: "https://www.trplus.com.tw/p/123",
  ruten: "https://www.ruten.com.tw/item/123/"
};
for (const [site, page] of Object.entries(pages)) {
  const url = new URL(page);
  url.searchParams.set("utm_source", "test");
  url.hash = "section";
  const result = resolve(url.href);
  assert.equal(result.site, site);
  assert.equal(result.title, "Example Product", site);
  assert.equal(result.url, page, site);
  for (const canonical of [
    url.origin + "/", page.replace("123", "999"), page.replace("https:", "http:"),
    page.replace(url.host, "other." + url.host), "https://example.org/product/123"
  ]) {
    assert.equal(resolve(url.href, { canonical, product: true }).url, page, canonical);
  }
}

const item = { "@type": "Product", name: "Recommendation" };
const list = { "@type": "ItemList", itemListElement: [{ item }] };
for (const page of Object.values(pages)) {
  const origin = new URL(page).origin;
  for (const route of ["/search?q=test", "/category/books", "/"]) {
    assert.equal(resolve(origin + route, { ld: list }).error, "PRODUCT_PAGE_NOT_DETECTED", origin + route);
  }
}
for (const slug of ["商品", encodeURIComponent("商品"), "usb-adapter"]) {
  assert.equal(resolve("https://shopee.tw/" + slug + "-i.123.456?ref=test").url, pages.shopee);
}
for (const query of ["", "?gdid=", "?gdid=%20", "?gdid=1&gdid=2", "?gdid=%23", "?utm_source=test"]) {
  const url = "https://tw.buy.yahoo.com/gdsale/gdsale.asp" + query;
  assert.equal(resolve(url, { product: true, ld: item }).error, "PRODUCT_PAGE_NOT_DETECTED", url);
}
assert.equal(resolve(pages.books + "?tag=old", { canonical: pages.books }).url, pages.books);
const legacy = "https://www.momoshop.com.tw/goods/GoodsDetail.jsp";
for (const key of ["i_code", "goodsCode", "goods_no"]) {
  const canonical = legacy + "?i_code=999";
  assert.equal(resolve(legacy + "?" + key + "=123", { canonical }).url, legacy + "?i_code=123");
}
const tp = "https://www.momoshop.com.tw/TP/TP0001/goodsDetail/TP0001123";
assert.equal(resolve(tp + "?i_code=TP0001123").url, tp);
assert.equal(resolve(pages.shopee, { canonical: "https://shopee.tw/商品-i.123.987" }).url, pages.shopee);
assert.equal(resolve(pages.momo, { canonical: "https://m.momoshop.com.tw/product/123" }).url, pages.momo);
assert.equal(resolve(pages.books, { canonical: pages.books + "?id=999" }).url, pages.books);
assert.equal(resolve(pages.books, { canonical: "invalid" }).url, pages.books);
assert.equal(resolve(pages.books, { canonical: "https://user@www.books.com.tw/products/123" }).url, pages.books);
const alternate = "https://www.eslite.com/special/123";
for (const ld of [list, { "@graph": [list] }, [item, item], { related: item }]) {
  assert.equal(resolve(alternate, { ld }).error, "PRODUCT_PAGE_NOT_DETECTED");
}
assert.equal(resolve(alternate, { ld: { "@graph": [item] } }).url, alternate);
assert.equal(resolve(alternate, { product: true }).url, alternate);
assert.equal(resolve(alternate, { ld: list, product: true }).error, "PRODUCT_PAGE_NOT_DETECTED");
assert.equal(resolve(alternate, { ld: { "@type": "WebPage", mainEntity: item } }).url, alternate);
assert.equal(resolve(pages.etmall, { ld: list }).title, "Example Product");
assert.equal(resolve(pages.etmall, { ld: [list, { ...item, name: "Main Product" }] }).title, "Main Product");
assert.equal(resolve(pages.etmall, { ld: { "@graph": [item, {
  "@type": "WebPage", mainEntity: { ...item, name: "Main Product" }
}] } }).title, "Main Product");
assert.equal(resolve("https://shopee.tw/i.123.456?ref=test").url, pages.shopee);
assert.equal(resolve("https://shopee.tw/123/456?ref=test").url, pages.shopee);
assert.equal(resolve("https://shopee.tw/search/123/456", { ld: list }).success, false);
assert.equal(resolve("https://www.books.com.tw/search", { product: true, ld: item }).success, false);
assert.equal(resolve("https://www.ruten.com.tw/category/123", { ld: item }).success, false);
assert.equal(resolve("https://tw.buy.yahoo.com/item/123?utm_medium=abc").url, "https://tw.buy.yahoo.com/item/123");
console.log("Product resolution tests passed.");
