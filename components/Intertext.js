(function () {
  const h = React.createElement;
  function Intertext({ allusions, onAllusionsChange, allusionColor, onAllusionColorChange }) {
    return h("section", { className: "transtext-tab-panel", "aria-label": "Intertext" },
      h(Allusions, { items: allusions, onChange: onAllusionsChange, color: allusionColor, onColorChange: onAllusionColorChange })
    );
  }
  window.Intertext = Intertext;
})();