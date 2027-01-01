(function (root) {
  root.SLC = root.SLC || {};
  root.SLC.parsers = root.SLC.parsers || {};
  root.SLC.parsers.shopee = {
    id: "shopee",
    label: "Shopee",
    resolve: function () {
      const title = root.SLC.extractTitle("shopee");
      return { title, url: root.SLC.productUrl("shopee"), site: "shopee" };
    }
  };
})(globalThis);
