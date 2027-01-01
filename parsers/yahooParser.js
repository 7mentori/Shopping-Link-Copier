(function (root) {
  root.SLC = root.SLC || {};
  root.SLC.parsers = root.SLC.parsers || {};
  root.SLC.parsers.yahoo = {
    id: "yahoo",
    label: "Yahoo Shopping",
    resolve: function () {
      const title = root.SLC.extractTitle("yahoo");
      return { title, url: root.SLC.productUrl("yahoo"), site: "yahoo" };
    }
  };
})(globalThis);
