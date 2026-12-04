(function () {
  const h = React.createElement;
  function TranstextSubcategory({ title, children, texts = [], onToggle, showingTexts = false }) {
    return h("section", { className: "transtext-subcategory" },
      h("div", { className: "transtext-subcategory-heading" },
        h("button", { type: "button", className: "transtext-subcategory-tab", onClick: () => onToggle && onToggle(!showingTexts), "aria-pressed": showingTexts }, title),
        h("button", { type: "button", className: "transtext-subcategory-toggle", onClick: () => onToggle && onToggle(!showingTexts), title: showingTexts ? "Show elements" : "Show associated text", "aria-label": showingTexts ? "Show elements" : "Show associated text" }, h(Icon, { name: showingTexts ? "book-lines" : "book-blank" }))
      ),
      showingTexts
        ? h("ul", { className: "transtext-associated-texts" }, texts.length ? texts.map((item, index) => h("li", { key: item.id || index }, item.text)) : h("li", null, "No highlighted text"))
        : children
    );
  }
  window.TranstextSubcategory = TranstextSubcategory;
})();