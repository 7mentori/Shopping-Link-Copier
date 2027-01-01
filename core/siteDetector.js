(function (root) {
  const sites = {
    pchome: { hosts: ["24h.pchome.com.tw"], label: "PChome 24h", route: /\/prod\/[A-Za-z0-9-]+/i },
    momo: { hosts: ["momoshop.com.tw"], label: "momo", route: /\/(?:product\/\d+|goods\/GoodsDetail\.jsp|TP\/[^/]+\/goodsDetail\/[^/]+)\/?$/i },
    shopee: { hosts: ["shopee.tw"], label: "Shopee", route: /^\/(?:(?:[^/]+\/)?\d+\/\d+|[^/]*-i\.\d+\.\d+|[A-Za-z0-9_-]+\.\d+\.\d+)\/?$/i },
    yahoo: { hosts: ["tw.buy.yahoo.com"], label: "Yahoo Shopping", route: /\/(?:gdsale|item)\/[^/]+/i },
    books: { hosts: ["books.com.tw"], label: "Books.com.tw", route: /\/products\/[A-Za-z0-9]+/i },
    eslite: { hosts: ["eslite.com"], label: "Eslite", route: /\/product\/[^/]+/i },
    etmall: { hosts: ["etmall.com.tw"], label: "ETMall", route: /\/(?:i|p|product|goods)\/[^/]+/i },
    coupang: { hosts: ["coupang.com.tw", "tw.coupang.com"], label: "Coupang", route: /\/(?:vp\/)?products?\/\d+/i },
    trplus: { hosts: ["trplus.com.tw"], label: "特力屋", route: /\/p\/[A-Za-z0-9]+/i },
    ruten: { hosts: ["ruten.com.tw"], label: "露天拍賣", route: /\/item\/\d+\/?$/i }
  };

  function getSite(urlLike) {
    let url;
    try { url = new URL(urlLike || location.href); } catch (_) { return null; }
    const host = url.hostname.toLowerCase();
    for (const [id, site] of Object.entries(sites)) {
      if (site.hosts.some(domain => host === domain || host.endsWith("." + domain))) {
        return { id, ...site };
      }
    }
    return null;
  }

  function isProductPage(site, urlLike) {
    if (!site) return false;
    let url;
    try { url = new URL(urlLike || location.href); } catch (_) { return false; }
    if (url.protocol !== "https:" || url.username || url.password || getSite(url.href)?.id !== site.id) return false;
    const path = url.pathname;
    if (path === "/" || /^\/(?:search|category|categories|list|browse|catalog|shop)(?:[/.]|$)/i.test(path)) return false;
    if (site.id === "yahoo" && /\/gdsale\/gdsale\.asp\/?$/i.test(path)) {
      const ids = url.searchParams.getAll("gdid");
      return ids.length === 1 && /^[A-Za-z0-9_-]+$/.test(ids[0]);
    }
    if (site.id === "momo" && /\/goods\/GoodsDetail\.jsp\/?$/i.test(path)) {
      const p = url.searchParams;
      return Boolean((p.get("i_code") || p.get("goodsCode") || p.get("goods_no") || "").trim());
    }
    if (site.route.test(path)) return true;

    // Page metadata describes this document only, never a different URL.
    if (url.href !== location.href) return false;
    const ogType = document.querySelector('meta[property="og:type"]')?.content?.trim() || "";
    const data = root.SLC.readProductJsonLd?.();
    if (data?.list) return false;
    return /^(?:og:)?product(?::item)?$/i.test(ogType) || Boolean(data?.single);
  }

  root.SLC = root.SLC || {};
  root.SLC.sites = sites;
  root.SLC.getSite = getSite;
  root.SLC.isProductPage = isProductPage;
})(globalThis);
