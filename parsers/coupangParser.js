(function (root) {
  root.SLC = root.SLC || {};
  root.SLC.parsers = root.SLC.parsers || {};
  root.SLC.parsers.coupang = {
    id: "coupang",
    label: "Coupang",
    resolve: function () {
      const title = root.SLC.extractTitle("coupang");
      return { title, url: root.SLC.productUrl("coupang"), site: "coupang" };
    }
  };
})(globalThis);
