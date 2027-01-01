(function (root) {
  root.SLC = root.SLC || {};
  root.SLC.parsers = root.SLC.parsers || {};
  root.SLC.parsers.eslite = {
    id: "eslite",
    label: "Eslite",
    resolve: function () {
      const title = root.SLC.extractTitle("eslite");
      return { title, url: root.SLC.productUrl("eslite"), site: "eslite" };
    }
  };
})(globalThis);
