(function () {
  const h = React.createElement;
  function HighlightMenuButton({ position, onClick }) {
    return h("button", {
      type: "button",
      className: "highlight-menu-button",
      style: { left: position.x + "px", top: position.y + "px" },
      onMouseDown: event => event.preventDefault(),
      onClick,
      "aria-label": "Show Transtext options",
      title: "Show Transtext options"
    },
      h("i", { "data-lucide": "file-text", "aria-hidden": "true" })
    );
  }
  window.HighlightMenuButton = HighlightMenuButton;
})();