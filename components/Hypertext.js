(function () {
  const h = React.createElement;
  function Hypertext({ fictionalizations, onFictionalizationsChange, onAddFictionalization, onDeleteFictionalization, serializationParts = [], onSerializationPartsChange, onAddSerializationPart, onSelectSerializationPart, selectedSerializationId }) {
    return h("section", { className: "transtext-tab-panel hypertext-panel", "aria-label": "Hypertext" },
      h(Serialization, {
        items: serializationParts, onChange: onSerializationPartsChange, onAdd: onAddSerializationPart,
        onSelect: onSelectSerializationPart, selectedId: selectedSerializationId
      }),
      h(Fictionalization, {
        items: fictionalizations, onChange: onFictionalizationsChange,
        onAdd: onAddFictionalization, onDelete: onDeleteFictionalization
      })
    );
  }
  window.Hypertext = Hypertext;
})();