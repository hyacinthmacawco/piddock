(function () {
  const h = React.createElement;

  function Allusions({ items, onChange, color, onColorChange }) {
    function updateItem(id, reference) {
      onChange(items.map((item) => item.id === id ? { ...item, reference } : item));
    }

    return h("section", { className: "allusions" },
      h("div", { className: "allusions-heading" },
        h("h3", null, "Allusions"),
        h("input", {
          className: "allusions-color",
          type: "color",
          value: color,
          onChange: (event) => onColorChange(event.target.value),
          "aria-label": "Allusion highlight colour",
          title: "Allusion highlight colour"
        })
      ),
      h("div", { className: "allusions-list", "aria-label": "Allusions list" },
        items.map((item) => h("article", { className: "allusion-item", key: item.id },
          h("span", { className: "allusion-selected-text" }, item.selectedText),
          h("span", { className: "allusion-arrow", "aria-hidden": "true" },
            h("svg", { viewBox: "0 0 24 24", width: 18, height: 18, fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round" },
              h("path", { d: "M4 12h15M13 6l6 6-6 6" })
            )
          ),
          h("textarea", {
            className: "allusion-reference",
            value: item.reference,
            placeholder: "Allusion to...",
            rows: 1,
            "aria-label": "Allusion to " + item.selectedText,
            onChange: (event) => updateItem(item.id, event.target.value)
          })
        ))
      )
    );
  }

  window.Allusions = Allusions;
})();