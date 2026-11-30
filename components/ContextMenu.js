(function () {
  const h = React.createElement;

  function ContextMenu({ selection, fictionalizations, onApply }) {
    if (!selection) return null;

    return h("div", {
      className: "context-menu",
      role: "group",
      "aria-label": "Apply fictionalization"
    },
      h("h4", null, "Fictionalization"),
      fictionalizations.length
        ? h("div", { className: "context-menu-options" },
            fictionalizations.map((item) =>
              h("label", { className: "context-menu-option", key: item.id },
                h("input", {
                  type: "radio",
                  name: "selected-fictionalization",
                  value: item.id,
                  onChange: () => onApply(item.id)
                }),
                h("span", null, (item.fictionalization || "Untitled") + " → " + (item.fictionalized || "Untitled"))
              )
            )
          )
        : h("p", { className: "context-menu-empty" }, "Add a fictionalization in the sidebar first.")
    );
  }

  window.ContextMenu = ContextMenu;
})();