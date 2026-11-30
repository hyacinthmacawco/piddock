(function () {
  const h = React.createElement;

  function ToggleTranstext({ isOpen, onClick }) {
    return h("button", {
      className: "toggle-transtext",
      type: "button",
      onClick,
      "aria-label": isOpen ? "Close Transtext" : "Open Transtext",
      "aria-expanded": isOpen,
      title: isOpen ? "Close Transtext" : "Open Transtext"
    },
      h("i", { "data-lucide": "book-open", "aria-hidden": "true" })
    );
  }

  window.ToggleTranstext = ToggleTranstext;
})();