(function () {
  const h = React.createElement;
  function TranstextMenu(p) {
    const target = p.selection || p.hoverContext;
    const highlighted = Array.isArray(p.highlightedTranstext) ? p.highlightedTranstext : [];
    const hasHighlighted = (type, entityId) => highlighted.some(item =>
      item.type === type && (entityId === undefined || item.entityId === entityId)
    );
    const tab = p.sidebarActiveTab || "Intertext";
    if (!target || !p.position || p.mode !== "full") return null;
    const hasTarget = !!(p.selection || p.hoverContext);
    let panel;
    if (tab === "Intertext") panel = h("div", { className: "transtext-menu-options" },
      h("label", { className: "transtext-menu-option" },
        h("input", { type: "radio", name: "transtext-intertext", checked: hasHighlighted("allusion"), disabled: !p.selection, onChange: p.onAddAllusion }),
        h("span", null, "Allusion")
      )
    );
    else if (tab === "Hypertext") panel = p.fictionalizations.length
      ? h("div", { className: "transtext-menu-options" }, p.fictionalizations.map(x =>
          h("label", { className: "transtext-menu-option", key: x.id },
            h("input", { type: "radio", name: "transtext-hypertext", checked: hasHighlighted("fictionalization", x.id), disabled: !hasTarget, onChange: () => p.onApply(x.id) }),
            h("span", null, (x.fictionalization || "Untitled") + " → " + (x.fictionalized || "Untitled"))
          )
        ))
      : h("p", { className: "transtext-menu-empty" }, "Add a fictionalization in the Hypertext tab.");
    else if (tab === "Paratext") {
      const reviews = p.paratext && Array.isArray(p.paratext.reviews) ? p.paratext.reviews : [];
      panel = h("div", { className: "transtext-menu-options" },
        ["title", "preface"].map(field => h("label", { className: "transtext-menu-option", key: field },
          h("input", { type: "radio", name: "transtext-paratext", checked: hasHighlighted("paratext-" + field), disabled: !hasTarget || !(p.paratext[field] || "").trim(), onChange: () => p.onApplyParatext(field) }),
          h("span", null, field === "title" ? "Title" : "Preface")
        )),
        reviews.map(review => h("label", { className: "transtext-menu-option", key: review.id },
          h("input", { type: "radio", name: "transtext-paratext", checked: hasHighlighted("paratext-review", review.id), disabled: !hasTarget || !(review.title || "").trim(), onChange: () => p.onApplyReview(review.id) }),
          h("span", null, review.title || "Untitled review")
        ))
      );
    } else if (tab === "Architext") {
      const genres = p.architext && Array.isArray(p.architext.genres) ? p.architext.genres : [];
      panel = h("div", { className: "transtext-menu-options" }, genres.length
        ? genres.map(g => h("label", { className: "transtext-menu-option", key: g.id },
            h("input", { type: "radio", name: "transtext-genre", checked: hasHighlighted("genre", g.id), disabled: !hasTarget || !g.name.trim(), onChange: () => p.onApplyGenre(g.id) }),
            h("span", null, g.name || "Untitled genre")
          ))
        : h("p", { className: "transtext-menu-empty" }, "Add genres in the Architext tab.")
      );
    } else panel = h(Metatext, { narrativeParts: p.narrativeParts, menuMode: true, onApplyNarrativePart: p.onApplyNarrativePart, selectedNarrativePartIds: highlighted.filter(item => item.type === "narrative").map(item => item.entityId) });
    return h("div", {
      className: "transtext-menu",
      style: { left: p.position.x + "px", top: p.position.y + "px" },
      role: "group", "aria-label": "Transtext menu",
      onMouseDown: e => {
        e.stopPropagation();
        if (e.target.closest("button, label")) e.preventDefault();
      }
    },
      h("button", { type: "button", className: "transtext-menu-clear", onClick: () => p.onClear(tab), title: "Delete highlight", "aria-label": "Delete highlight" }, h(Icon, { name: "trash-2" })),
      panel
    );
  }
  window.TranstextMenu = TranstextMenu;
})();