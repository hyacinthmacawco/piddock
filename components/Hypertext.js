(function () {
  const h = React.createElement;
  function Hypertext(p) {
    return h("section", { className: "transtext-tab-panel hypertext-panel", "aria-label": "Hypertext" },
      h(Serialization, {
        items: p.serializationParts || [], onChange: p.onSerializationPartsChange, onAdd: p.onAddSerializationPart,
        onSelect: p.onSelectSerializationPart, selectedId: p.selectedSerializationId,
        annotations: p.annotations, text: p.text, onDeleteAnnotation: p.onDeleteAnnotation
      }),
      h(Fictionalization, {
        items: p.fictionalizations || [], onChange: p.onFictionalizationsChange,
        onAdd: p.onAddFictionalization, onDelete: p.onDeleteFictionalization,
        annotations: p.annotations, text: p.text, onDeleteAnnotation: p.onDeleteAnnotation
      })
    );
  }
  window.Hypertext = Hypertext;
})();