(function () {
  const h = React.createElement;
  function Element({ title, onAdd, children, className = "", color, onColorChange, texts = [], onDeleteText }) {
    const [showingTexts, setShowingTexts] = React.useState(false);
    return h("section", { className: "transtext-element " + className },
      h("div", { className: "transtext-element-heading" },
        h("h2", null, title),
        h("div", { className: "transtext-element-actions" },
          onAdd
            ? h("button", { type: "button", className: "transtext-element-add", onClick: onAdd, title: "Add " + title, "aria-label": "Add " + title }, h(Icon, { name: "plus" }))
            : h(HighlightSelector, { value: color || "#d9e8ff", onChange: onColorChange || (() => {}), ariaLabel: title + " highlight colour" }),
          h("button", { type: "button", className: "transtext-element-toggle", onClick: () => setShowingTexts(value => !value), title: showingTexts ? "Show elements" : "Show highlighted text", "aria-label": showingTexts ? "Show elements" : "Show highlighted text" }, h(Icon, { name: showingTexts ? "page-filled" : "page-blank" }))
        )
      ),
      showingTexts
        ? h("div", { className: "transtext-associated-text-list" }, texts.length ? texts.map((item, index) => h("div", { className: "transtext-associated-text-row", key: item.id || index }, h("span", { className: "transtext-associated-text" }, item.text), h("button", { type: "button", className: "transtext-associated-text-delete", onClick: () => onDeleteText && onDeleteText(item.id), "aria-label": "Remove highlighted text", title: "Remove highlight" }, h(Icon, { name: "trash-2" })))) : h("p", { className: "transtext-associated-text-empty" }, "No highlighted text"))
        : children
    );
  }
  window.PiddockElement = Element;
})();