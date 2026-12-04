(function () {
  const h = React.createElement;
  function TranstextElement({ title, onAdd, children, className = "" }) {
    return h("section", { className: "transtext-element " + className },
      h("div", { className: "transtext-element-heading" },
        h("h2", null, title),
        onAdd ? h("button", { type: "button", className: "transtext-element-add", onClick: onAdd, title: "Add " + title, "aria-label": "Add " + title }, h(Icon, { name: "plus" })) : null
      ),
      children
    );
  }
  window.TranstextElement = TranstextElement;
})();