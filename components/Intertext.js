(function () {
  const h = React.createElement;
  function Intertext({ allusions, onAllusionsChange, onDeleteAllusion, allusionColor, onAllusionColorChange }) {
    return h("section", { className: "transtext-tab-panel", "aria-label": "Intertext" },
      h(Allusions, { items: allusions, onChange: onAllusionsChange, onDelete: onDeleteAllusion, color: allusionColor, onColorChange: onAllusionColorChange })
    );
  }
  window.Intertext = Intertext;
})();