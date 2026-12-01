(function () {
  const h = React.createElement;
  function Fictionalizations({ items, onChange, onAdd, onDelete }) {
    function updateItem(id, changes) { onChange(items.map(item => item.id === id ? { ...item, ...changes } : item)); }
    return h("section", { className: "fictionalizations" },
      h("div", { className: "fictionalizations-heading" },
        h("h2", null, "Fictionalizations"),
        h("button", { type: "button", className: "add-fictionalization", onClick: onAdd, "aria-label": "Add fictionalization", title: "Add fictionalization" }, h(Icon, { name: "plus" }))
      ),
      h("div", { className: "fictionalizations-list", "aria-label": "Fictionalizations list" },
        items.map((item, index) => h("article", { className: "fictionalization-item", key: item.id },
          h("div", { className: "fictionalization-pair" },
            h("input", { className: "fictionalization-color", type: "color", value: item.color, "aria-label": "Highlight colour for " + (item.fictionalization || "fictionalization " + (index + 1)), onChange: event => updateItem(item.id, { color: event.target.value }) }),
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
  window.Fictionalizations = Fictionalizations;
})();