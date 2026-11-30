(function () {
  const h = React.createElement;
  function Metatext({ narrativeParts, onNarrativePartsChange, onAddNarrativePart, menuMode, onApplyNarrativePart }) {
    if (menuMode) {
      return h("div", { className: "context-menu-options narrative-part-options" },
        narrativeParts.length
          ? narrativeParts.map((part) => h("label", { className: "context-menu-option", key: part.id },
              h("input", { type: "radio", name: "transtext-metatext", value: part.id, onChange: () => onApplyNarrativePart(part.id) }),
              h("span", null, part.description || "Untitled part")
            ))
          : h("p", { className: "context-menu-empty" }, "Add parts in the Narrative Structure section.")
      );
    }
    return h("section", { className: "transtext-tab-panel metatext-panel", "aria-label": "Metatext" },
      h(NarrativeStructure, { parts: narrativeParts, onChange: onNarrativePartsChange, onAdd: onAddNarrativePart })
    );
  }
  window.Metatext = Metatext;
})();