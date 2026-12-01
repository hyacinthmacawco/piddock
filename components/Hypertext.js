(function () {
  const h = React.createElement;
  function Hypertext({ fictionalizations, onFictionalizationsChange, onAddFictionalization, onDeleteFictionalization }) {
    return h("section", { className: "transtext-tab-panel hypertext-panel", "aria-label": "Hypertext" },
      h(Fictionalizations, { items: fictionalizations, onChange: onFictionalizationsChange, onAdd: onAddFictionalization, onDelete: onDeleteFictionalization })
    );
  }
  window.Hypertext = Hypertext;
})();