(function () {
  const h = React.createElement;
  function Hypertext({ fictionalizations, onFictionalizationsChange, onAddFictionalization }) {
    return h("section", { className: "transtext-tab-panel", "aria-label": "Hypertext" },
      h(Fictionalizations, { items: fictionalizations, onChange: onFictionalizationsChange, onAdd: onAddFictionalization })
    );
  }
  window.Hypertext = Hypertext;
})();