(function () {
  const h = React.createElement;
  function ContextMenu(p) {
    const target = p.selection || p.hoverContext;
    const [tab, setTab] = React.useState(p.sidebarActiveTab || "Intertext");
    const was = React.useRef(false);
    React.useEffect(() => {
      const visible = p.mode !== "hidden";
      if (visible && !was.current) setTab(p.sidebarActiveTab || "Intertext");
      if (p.sidebarActiveTab) setTab(p.sidebarActiveTab);
      was.current = visible;
    }, [p.mode, p.sidebarActiveTab]);
    if (!target || !p.position || p.mode === "hidden") return null;
    if (p.mode === "compact") return h("button", {
      type: "button", className: "context-menu-compact",
      style: { left: p.position.x + "px", top: p.position.y + "px" },
      onMouseDown: e => e.preventDefault(), onClick: p.onExpand,
      "aria-label": "Show Transtext options", title: "Show Transtext options"
    }, "＋");
    const tabs = ["Intertext", "Hypertext", "Paratext", "Architext", "Metatext"];
    const hasTarget = !!(p.selection || p.hoverContext);
    let panel;
    if (tab === "Intertext") panel = h("div", { className: "context-menu-options" },
      h("label", { className: "context-menu-option" },
        h("input", { type: "radio", name: "transtext-intertext", disabled: !p.selection, onChange: p.onAddAllusion }),
        h("span", null, "Allusion")
      )
    );
    else if (tab === "Hypertext") panel = p.fictionalizations.length
      ? h("div", { className: "context-menu-options" }, p.fictionalizations.map(x =>
          h("label", { className: "context-menu-option", key: x.id },
            h("input", { type: "radio", name: "transtext-hypertext", disabled: !hasTarget, onChange: () => p.onApply(x.id) }),
            h("span", null, (x.fictionalization || "Untitled") + " → " + (x.fictionalized || "Untitled"))
          )
        ))
      : h("p", { className: "context-menu-empty" }, "Add a fictionalization in the Hypertext tab.");
    else if (tab === "Paratext") {
      const reviews = p.paratext && Array.isArray(p.paratext.reviews) ? p.paratext.reviews : [];
      panel = h("div", { className: "context-menu-options" },
        ["title", "preface"].map(field => h("label", { className: "context-menu-option", key: field },
          h("input", { type: "radio", name: "transtext-paratext", disabled: !hasTarget || !(p.paratext[field] || "").trim(), onChange: () => p.onApplyParatext(field) }),
          h("span", null, field === "title" ? "Title" : "Preface")
        )),
        reviews.map(review => h("label", { className: "context-menu-option", key: review.id },
          h("input", { type: "radio", name: "transtext-paratext", disabled: !hasTarget || !(review.title || "").trim(), onChange: () => p.onApplyReview(review.id) }),
          h("span", null, review.title || "Untitled review")
        ))
      );
    } else if (tab === "Architext") {
      const genres = p.architext && Array.isArray(p.architext.genres) ? p.architext.genres : [];
      panel = h("div", { className: "context-menu-options" }, genres.length
        ? genres.map(g => h("label", { className: "context-menu-option", key: g.id },
            h("input", { type: "radio", name: "transtext-genre", disabled: !hasTarget || !g.name.trim(), onChange: () => p.onApplyGenre(g.id) }),
            h("span", null, g.name || "Untitled genre")
          ))
        : h("p", { className: "context-menu-empty" }, "Add genres in the Architext tab.")
      );
    } else panel = h(Metatext, { narrativeParts: p.narrativeParts, menuMode: true, onApplyNarrativePart: p.onApplyNarrativePart });
    return h("div", {
      className: "context-menu",
      style: { left: p.position.x + "px", top: p.position.y + "px" },
      role: "group", "aria-label": "Transtext menu",
      onMouseDown: e => e.stopPropagation()
    },
      h("nav", { className: "context-menu-tabs", "aria-label": "Transtext categories" },
        tabs.map(t => h("button", { key: t, type: "button", className: "context-menu-tab" + (tab === t ? " is-active" : ""), onClick: () => setTab(t) }, t))
      ),
      h("button", { type: "button", className: "context-menu-clear", onClick: p.onClear }, "Clear transtext"),
      panel
    );
  }
  window.ContextMenu = ContextMenu;
})();