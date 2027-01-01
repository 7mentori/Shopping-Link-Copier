(function (root) {
  root.SLC = root.SLC || {};
  root.SLC.parsers = root.SLC.parsers || {};
  root.SLC.parsers.pchome = {
    id: "pchome",
    label: "PChome 24h",
    resolve: function () {
      const title = root.SLC.extractTitle("pchome");
      return { title, url: root.SLC.productUrl("pchome"), site: "pchome" };
    }
  };
})(globalThis);
