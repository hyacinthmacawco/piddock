(function () {
  const h = React.createElement;
  function TranstextSubcategory({ title, children, texts = [] }) {
    const [showingTexts, setShowingTexts] = React.useState(false);
    return h("section", { className: "transtext-subcategory" },
      h("div", { className: "transtext-subcategory-heading" },
        h("button", { type: "button", className: "transtext-tab is-active transtext-subcategory-tab", "aria-current": "page" }, title),
        h("button", { type: "button", className: "transtext-subcategory-toggle", onClick: () => setShowingTexts(value => !value), title: showingTexts ? "Show elements" : "Show associated text", "aria-label": showingTexts ? "Show elements" : "Show associated text" }, h(Icon, { name: showingTexts ? "page-filled" : "page-blank" }))
      ),
      showingTexts
        ? h("ul", { className: "transtext-associated-texts" }, texts.length ? texts.map((item, index) => h("li", { key: item.id || index }, item.text)) : h("li", null, "No highlighted text"))
        : children
    );
  }
  window.TranstextSubcategory = TranstextSubcategory;
})();