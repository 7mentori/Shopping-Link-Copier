(function (root) {
  root.SLC = root.SLC || {};
  root.SLC.parsers = root.SLC.parsers || {};
  root.SLC.parsers.momo = {
    id: "momo",
    label: "momo",
    resolve: function () {
      const title = root.SLC.extractTitle("momo");
      return { title, url: root.SLC.productUrl("momo"), site: "momo" };
    }
  };
})(globalThis);
