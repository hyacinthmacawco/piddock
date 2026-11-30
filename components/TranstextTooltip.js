(function () {
  const h = React.createElement;
  function TranstextTooltip({ position, visible, onClick, onDismiss }) {
    if (!visible || !position) return null;
    return h("button", { type: "button", className: "transtext-tooltip", style: { left: position.x + "px", top: position.y + "px" }, onClick, onMouseLeave: onDismiss, title: "Open Transtext menu", "aria-label": "Open Transtext menu" }, h(Icon, { name: "book-open" }));
  }
  window.TranstextTooltip = TranstextTooltip;
})();