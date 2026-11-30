(function () {
  const h = React.createElement;

  function ToggleContext({ isOpen, onClick }) {
    return h(
      "button",
      {
        className: "toggle-context",
        type: "button",
        onClick,
        "aria-label": isOpen ? "Close context" : "Open context",
        "aria-expanded": isOpen,
        title: isOpen ? "Close context" : "Open context"
      },
      h(
        "svg",
        {
          viewBox: "0 0 24 24",
          width: 22,
          height: 22,
          fill: "none",
          stroke: "currentColor",
          strokeWidth: 1.6,
          strokeLinecap: "round",
          strokeLinejoin: "round",
          "aria-hidden": "true"
        },
        h("path", { d: "M6.5 3.75h7l4 4v12.5h-11z" }),
        h("path", { d: "M13.5 3.75v4h4" }),
        h("path", { d: "M9.5 12h5.5M9.5 15.5h5.5" })
      )
    );
  }

  window.ToggleContext = ToggleContext;
})();
