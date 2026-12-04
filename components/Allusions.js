(function () {
  const h = React.createElement;
  function Allusions({ items, onChange, onDelete, color, onColorChange, annotations = [], text = "" }) {
    function updateItem(id, changes) {
      onChange(items.map(item => item.id === id ? { ...item, ...changes } : item));
    }
    return h("section", { className: "allusions" },
      h(PiddockElement, {
        title: "Allusion",
        onAdd: () => onChange(items.concat({ id: "allusion-" + Date.now(), selectedText: "", reference: "", description: "", hypotextName: "", hypotextUrl: "", color: color || "#d9e8ff" })),
        color,
        onColorChange,
        texts: annotations.filter(item => item.type === "allusion").map(item => ({ id: item.id, text: text.slice(item.start, item.end) })),
        onDeleteText: onDelete
      },
        h("div", { className: "allusions-list", "aria-label": "Allusions list" },
          items.map(item => h("article", { className: "allusion-item", key: item.id },
            h("div", { className: "allusion-main-row" },
              h(HighlightSelector, { value: item.color || "#d9e8ff", onChange: value => updateItem(item.id, { color: value }), ariaLabel: "Allusion highlight colour" }),
              h("input", { className: "allusion-hypotext-url", type: "text", value: item.hypotextUrl || "", placeholder: "Hypotext URL", "aria-label": "Hypotext URL", onChange: event => updateItem(item.id, { hypotextUrl: event.target.value }) })
            ),
            h("textarea", { className: "allusion-description", rows: 2, value: item.description || "", placeholder: "Description", "aria-label": "Allusion description", onChange: event => updateItem(item.id, { description: event.target.value }) }),
            h("button", { type: "button", className: "delete-allusion", onClick: () => onDelete(item.id), "aria-label": "Delete allusion", title: "Delete allusion" }, h(Icon, { name: "trash-2" }))
          ))
        )
      )
    );
  }
  window.Allusions = Allusions;
})();