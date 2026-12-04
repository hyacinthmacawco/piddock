(function () {
  const h = React.createElement;
  function Fictionalization({ items, onChange, onAdd, onDelete, onDeleteAnnotation, annotations = [], text = "" }) {
    function updateItem(id, changes) { onChange(items.map(item => item.id === id ? { ...item, ...changes } : item)); }
    return h("section", { className: "fictionalizations" },
      h(PiddockElement, { title: "Fictionalization", onAdd, texts: annotations.filter(item => item.type === "fictionalization").map(item => ({ id: item.id, text: text.slice(item.start, item.end) })), onDeleteText: onDeleteAnnotation }),
      h("div", { className: "fictionalizations-list", "aria-label": "Fictionalization list" },
        items.map((item, index) => h("article", { className: "fictionalization-item", key: item.id },
          h("div", { className: "fictionalization-pair" },
            h(HighlightSelector, { value: item.color, ariaLabel: "Highlight colour for " + (item.fictionalization || "fictionalization " + (index + 1)), onChange: color => updateItem(item.id, { color }) }),
            h("input", { className: "fictionalization-name", type: "text", value: item.fictionalization, placeholder: "Fictionalization", "aria-label": "Fictionalization " + (index + 1), onChange: event => updateItem(item.id, { fictionalization: event.target.value }) }),
            h("span", { className: "fictionalization-arrow", "aria-hidden": "true" },
              h(Icon, { name: "arrow-right" })
            ),
            h("input", { className: "fictionalized-name", type: "text", value: item.fictionalized, placeholder: "Fictionalized", "aria-label": "Fictionalized " + (index + 1), onChange: event => updateItem(item.id, { fictionalized: event.target.value }) })
          ),
          h("button", {
            type: "button",
            className: "delete-fictionalization",
            onClick: () => onDelete(item.id),
            "aria-label": "Delete fictionalization " + (index + 1),
            title: "Delete fictionalization"
          }, h(Icon, { name: "trash-2" })),
          h("textarea", { className: "fictionalization-description", rows: 2, value: item.description || "", placeholder: "Description", "aria-label": "Fictionalization description " + (index + 1), onChange: event => updateItem(item.id, { description: event.target.value }) })
        ))
      )
    );
  }
  window.Fictionalization = Fictionalization;
})();