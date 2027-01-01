(function (root) {
  root.SLC = root.SLC || {};
  root.SLC.parsers = root.SLC.parsers || {};
  root.SLC.parsers.trplus = {
    id: "trplus",
    label: "特力屋",
    resolve: function () {
      const title = root.SLC.extractTitle("trplus");
      return { title, url: root.SLC.productUrl("trplus"), site: "trplus" };
    }
  };
})(globalThis);
