(function () {
  const h = React.createElement;
  function Intertext({ fictionalizations, onFictionalizationsChange, onAddFictionalization }) {
    return h("section", { className: "transtext-tab-panel", "aria-label": "Intertext" },
      h(Fictionalizations, {
        items: fictionalizations,
        onChange: onFictionalizationsChange,
        onAdd: onAddFictionalization
      })
    );
  }
  window.Intertext = Intertext;
})();