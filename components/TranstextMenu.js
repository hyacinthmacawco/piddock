(function () {
  const h = React.createElement;
  function TranstextMenu(p) {
    const target = p.selection || p.hoverContext;
    const [tab, setTab] = React.useState(p.sidebarActiveTab || "Intertext");
    const was = React.useRef(false);
    React.useEffect(() => {
      const visible = p.mode !== "hidden";
      if (visible && !was.current) setTab(p.highlightedTranstext?.tab || p.sidebarActiveTab || "Intertext");
      if (p.highlightedTranstext?.tab && visible) setTab(p.highlightedTranstext.tab);
      else if (p.sidebarActiveTab && !p.highlightedTranstext) setTab(p.sidebarActiveTab);
      was.current = visible;
    }, [p.mode, p.sidebarActiveTab, p.highlightedTranstext]);
    if (!target || !p.position || p.mode !== "full") return null;
    const tabs = ["Intertext", "Hypertext", "Paratext", "Architext", "Metatext"];
    const hasTarget = !!(p.selection || p.hoverContext);
    let panel;
    if (tab === "Intertext") panel = h("div", { className: "transtext-menu-options" },
      h("label", { className: "transtext-menu-option" },
        h("input", { type: "radio", name: "transtext-intertext", checked: p.highlightedTranstext?.type === "allusion", disabled: !p.selection, onChange: p.onAddAllusion }),
        h("span", null, "Allusion")
      )
    );
    else if (tab === "Hypertext") panel = p.fictionalizations.length
      ? h("div", { className: "transtext-menu-options" }, p.fictionalizations.map(x =>
          h("label", { className: "transtext-menu-option", key: x.id },
            h("input", { type: "radio", name: "transtext-hypertext", checked: p.highlightedTranstext?.type === "fictionalization" && p.highlightedTranstext.entityId === x.id, disabled: !hasTarget, onChange: () => p.onApply(x.id) }),
            h("span", null, (x.fictionalization || "Untitled") + " → " + (x.fictionalized || "Untitled"))
          )
        ))
      : h("p", { className: "transtext-menu-empty" }, "Add a fictionalization in the Hypertext tab.");
    else if (tab === "Paratext") {
      const reviews = p.paratext && Array.isArray(p.paratext.reviews) ? p.paratext.reviews : [];
      panel = h("div", { className: "transtext-menu-options" },
        ["title", "preface"].map(field => h("label", { className: "transtext-menu-option", key: field },
          h("input", { type: "radio", name: "transtext-paratext", checked: p.highlightedTranstext?.type === "paratext-" + field, disabled: !hasTarget || !(p.paratext[field] || "").trim(), onChange: () => p.onApplyParatext(field) }),
          h("span", null, field === "title" ? "Title" : "Preface")
        )),
        reviews.map(review => h("label", { className: "transtext-menu-option", key: review.id },
          h("input", { type: "radio", name: "transtext-paratext", checked: p.highlightedTranstext?.type === "paratext-review" && p.highlightedTranstext.entityId === review.id, disabled: !hasTarget || !(review.title || "").trim(), onChange: () => p.onApplyReview(review.id) }),
          h("span", null, review.title || "Untitled review")
        ))
      );
    } else if (tab === "Architext") {
      const genres = p.architext && Array.isArray(p.architext.genres) ? p.architext.genres : [];
      panel = h("div", { className: "transtext-menu-options" }, genres.length
        ? genres.map(g => h("label", { className: "transtext-menu-option", key: g.id },
            h("input", { type: "radio", name: "transtext-genre", checked: p.highlightedTranstext?.type === "genre" && p.highlightedTranstext.entityId === g.id, disabled: !hasTarget || !g.name.trim(), onChange: () => p.onApplyGenre(g.id) }),
            h("span", null, g.name || "Untitled genre")
          ))
        : h("p", { className: "transtext-menu-empty" }, "Add genres in the Architext tab.")
      );
    } else panel = h(Metatext, { narrativeParts: p.narrativeParts, menuMode: true, onApplyNarrativePart: p.onApplyNarrativePart, selectedNarrativePartId: p.highlightedTranstext?.type === "narrative" ? p.highlightedTranstext.entityId : null });
    return h("div", {
      className: "transtext-menu",
      style: { left: p.position.x + "px", top: p.position.y + "px" },
      role: "group", "aria-label": "Transtext menu",
      onMouseDown: e => e.stopPropagation()
    },
      h("nav", { className: "transtext-menu-tabs", "aria-label": "Transtext categories" },
        tabs.map(t => h("button", { key: t, type: "button", className: "transtext-menu-tab" + (tab === t ? " is-active" : ""), onClick: () => setTab(t) }, t)),
        h("button", { type: "button", className: "transtext-menu-clear", onClick: p.onClear, title: "Clear transtext", "aria-label": "Clear transtext" }, h(Icon, { name: "trash-2" }))
      ),
      panel
    );
  }
  window.TranstextMenu = TranstextMenu;
})();