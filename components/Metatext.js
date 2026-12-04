(function () {
  const h = React.createElement;
  function Metatext({ narrativeParts, onNarrativePartsChange, onAddNarrativePart, menuMode, onApplyNarrativePart, selectedNarrativePartIds = [], annotations, text, onDeleteAnnotation }) {
    if (menuMode) {
      return h("div", { className: "transtext-menu-options narrative-part-options" },
        narrativeParts.length
          ? narrativeParts.map((part) => h("label", { className: "transtext-menu-option", key: part.id },
              h("input", { type: "radio", name: "transtext-metatext", value: part.id, checked: selectedNarrativePartIds.includes(part.id), onChange: () => onApplyNarrativePart(part.id) }),
              h("span", null, part.description || "Untitled part")
            ))
          : h("p", { className: "transtext-menu-empty" }, "Add parts in the Narrative Structure section.")
      );
    }
    return h("section", { className: "transtext-tab-panel metatext-panel", "aria-label": "Metatext" },
      h(NarrativeStructure, { parts: narrativeParts, onChange: onNarrativePartsChange, onAdd: onAddNarrativePart, annotations, text, onDeleteAnnotation })
    );
  }
  window.Metatext = Metatext;
})();