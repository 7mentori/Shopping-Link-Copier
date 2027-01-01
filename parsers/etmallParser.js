(function (root) {
  root.SLC = root.SLC || {};
  root.SLC.parsers = root.SLC.parsers || {};
  root.SLC.parsers.etmall = {
    id: "etmall",
    label: "ETMall",
    resolve: function () {
      const title = root.SLC.extractTitle("etmall");
      return { title, url: root.SLC.productUrl("etmall"), site: "etmall" };
    }
  };
})(globalThis);
