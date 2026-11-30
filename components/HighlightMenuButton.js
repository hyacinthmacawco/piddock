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
      h("svg", {
        viewBox: "0 0 24 24", width: 20, height: 20, fill: "none",
        stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round",
        strokeLinejoin: "round", "aria-hidden": "true"
      },
        h("path", { d: "M6.5 3.75h7l4 4v12.5h-11z" }),
        h("path", { d: "M13.5 3.75v4h4" }),
        h("path", { d: "M9.5 12h5.5M9.5 15.5h5.5" })
      )
    );
  }
  window.HighlightMenuButton = HighlightMenuButton;
})();