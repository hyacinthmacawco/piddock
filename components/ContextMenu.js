(function () {
  const h = React.createElement;
  function ContextMenu(props) {
    const target = props.selection || props.hoverContext;
    const [activeTab, setActiveTab] = React.useState(props.sidebarActiveTab || "Intertext");
    const wasVisible = React.useRef(false);
    React.useEffect(() => {
      const isVisible = props.mode !== "hidden";
      if (isVisible && !wasVisible.current) setActiveTab(props.sidebarActiveTab || "Intertext");
      if (props.sidebarActiveTab) setActiveTab(props.sidebarActiveTab);
      wasVisible.current = isVisible;
    }, [props.mode, props.sidebarActiveTab]);
    if (!target || !props.position || props.mode === "hidden") return null;
    if (props.mode === "compact") {
      return h("button", {
        type: "button", className: "context-menu-compact",
        style: { left: props.position.x + "px", top: props.position.y + "px" },
        onMouseDown: (event) => event.preventDefault(), onClick: props.onExpand,
        "aria-label": "Show Transtext options", title: "Show Transtext options"
      }, "＋");
    }

    const tabs = ["Intertext", "Hypertext", "Paratext", "Architext", "Metatext"];
    let panel;
    if (activeTab === "Intertext") {
      panel = h("div", { className: "context-menu-options" },
        h("label", { className: "context-menu-option" },
          h("input", { type: "radio", name: "transtext-intertext", value: "allusion", disabled: !props.selection, onChange: props.onAddAllusion }),
          h("span", null, "Allusion")
        )
      );
    } else if (activeTab === "Hypertext") {
      panel = props.fictionalizations.length
        ? h("div", { className: "context-menu-options" },
            props.fictionalizations.map((item) => h("label", { className: "context-menu-option", key: item.id },
              h("input", { type: "radio", name: "transtext-hypertext", value: item.id, disabled: !props.selection && !props.hoverContext, onChange: () => props.onApply(item.id) }),
              h("span", null, (item.fictionalization || "Untitled") + " → " + (item.fictionalized || "Untitled"))
            ))
          )
        : h("p", { className: "context-menu-empty" }, "Add a fictionalization in the Hypertext tab.");
    } else if (activeTab === "Paratext") {
      panel = h(Paratext, { value: props.paratext, onChange: props.onParatextChange });
    } else if (activeTab === "Architext") {
      panel = h(Architext, { value: props.architext, onChange: props.onArchitextChange });
    } else {
      panel = h(Metatext, { narrativeParts: props.narrativeParts, menuMode: true, onApplyNarrativePart: props.onApplyNarrativePart });
    }

    return h("div", {
      className: "context-menu",
      style: { left: props.position.x + "px", top: props.position.y + "px" },
      role: "group",
      "aria-label": "Transtext menu"
    },
      h("nav", { className: "context-menu-tabs", "aria-label": "Transtext categories" },
        tabs.map((tab) => h("button", {
          key: tab, type: "button",
          className: "context-menu-tab" + (activeTab === tab ? " is-active" : ""),
          onClick: () => setActiveTab(tab)
        }, tab))
      ),
      h("button", { type: "button", className: "context-menu-clear", onClick: props.onClear }, "Clear transtext"),
      panel
    );
  }
  window.ContextMenu = ContextMenu;
})();