(function () {
  const h = React.createElement;

  function Fictionalizations({ items, onChange, onAdd }) {
    function updateItem(id, changes) {
      onChange(items.map((item) => item.id === id ? { ...item, ...changes } : item));
    }

    return h("section", { className: "fictionalizations" },
      h("div", { className: "fictionalizations-heading" },
        h("h3", null, "Fictionalizations"),
        h("button", {
          type: "button",
          className: "add-fictionalization",
          onClick: onAdd,
          "aria-label": "Add fictionalization",
          title: "Add fictionalization"
        }, "+")
      ),
      h("div", { className: "fictionalizations-list", "aria-label": "Fictionalizations list" },
        items.map((item, index) =>
          h("article", { className: "fictionalization-item", key: item.id },
            h("h4", { className: "fictionalization-pair" },
              h("textarea", {
                className: "fictionalization-name",
                value: item.fictionalization,
                placeholder: "Fictionalization",
                "aria-label": "Fictionalization " + (index + 1),
                rows: 1,
                onChange: (event) => updateItem(item.id, { fictionalization: event.target.value })
              }),
              h("span", { className: "fictionalization-arrow", "aria-hidden": "true" }, "→"),
              h("textarea", {
                className: "fictionalized-name",
                value: item.fictionalized,
                placeholder: "Fictionalized",
                "aria-label": "Fictionalized " + (index + 1),
                rows: 1,
                onChange: (event) => updateItem(item.id, { fictionalized: event.target.value })
              })
            ),
            h("label", { className: "fictionalization-color" },
              h("span", null, "Highlight colour"),
              h("input", {
                type: "color",
                value: item.color,
                "aria-label": "Highlight colour for " + (item.fictionalization || "fictionalization " + (index + 1)),
                onChange: (event) => updateItem(item.id, { color: event.target.value })
              })
            ),
            h("textarea", {
              className: "fictionalization-context",
              value: item.context,
              placeholder: "Context about this fictionalization...",
              "aria-label": "Context about " + (item.fictionalization || "fictionalization " + (index + 1)),
              rows: 3,
              onChange: (event) => updateItem(item.id, { context: event.target.value })
            })
          )
        )
      )
    );
  }

  window.Fictionalizations = Fictionalizations;
})();