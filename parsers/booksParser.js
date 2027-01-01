(function (root) {
  root.SLC = root.SLC || {};
  root.SLC.parsers = root.SLC.parsers || {};
  root.SLC.parsers.books = {
    id: "books",
    label: "Books.com.tw",
    resolve: function () {
      const title = root.SLC.extractTitle("books");
      return { title, url: root.SLC.productUrl("books"), site: "books" };
    }
  };
})(globalThis);
