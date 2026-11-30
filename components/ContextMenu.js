(function () {
  const h = React.createElement;

  function ContextMenu({ selection, hoverContext, mode, position, fictionalizations, onExpand, onApply, onClear }) {
    const target = selection || hoverContext;
    if (!target || !position || mode === "hidden") return null;

    if (mode === "compact") {
      return h("button", {
        type: "button",
        className: "context-menu-compact",
        style: { left: position.x + "px", top: position.y + "px" },
        onMouseDown: (event) => event.preventDefault(),
        onClick: onExpand,
        "aria-label": "Show Transtext options",
        title: "Show Transtext options"
      }, "＋");
    }

    return h("div", {
      className: "context-menu",
      style: { left: position.x + "px", top: position.y + "px" },
      role: "group",
      "aria-label": "Apply intertext relation"
    },
      h("button", {
        type: "button",
        className: "context-menu-clear",
        onClick: onClear
      }, "Clear transtext"),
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
        : h("p", { className: "context-menu-empty" }, "Add a fictionalization in Transtext under Intertext first.")
    );
  }

  window.ContextMenu = ContextMenu;
})();