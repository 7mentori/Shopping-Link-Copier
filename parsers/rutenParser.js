(function (root) {
  root.SLC = root.SLC || {};
  root.SLC.parsers = root.SLC.parsers || {};
  root.SLC.parsers.ruten = {
    id: "ruten",
    label: "露天拍賣",
    resolve: function () {
      const title = root.SLC.extractTitle("ruten");
      return { title, url: root.SLC.productUrl("ruten"), site: "ruten" };
    }
  };
})(globalThis);
