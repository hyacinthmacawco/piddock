(function () {
  const h = React.createElement;
  const paths = {
    plus: [h("path", { d: "M12 5v14M5 12h14" })],
    "arrow-right": [h("path", { d: "M5 12h14M13 6l6 6-6 6" })],
    pencil: [h("path", { d: "m16 4 4 4M4 20l4-.8L19 8a2.1 2.1 0 0 0-3-3L5 16z" })],
    "trash-2": [h("path", { d: "M3 6h18M8 6V4h8v2m-11 0 1 14h10l1-14M10 10v6m4-6v6" })],
    grip: [
      h("circle", { cx: "9", cy: "6", r: "1" }),
      h("circle", { cx: "15", cy: "6", r: "1" }),
      h("circle", { cx: "9", cy: "12", r: "1" }),
      h("circle", { cx: "15", cy: "12", r: "1" }),
      h("circle", { cx: "9", cy: "18", r: "1" }),
      h("circle", { cx: "15", cy: "18", r: "1" })
    ],
    "book-open": [h("path", { d: "M12 7v14M12 7C9 4.5 5.5 4 3 5v13c3-1 6-.5 9 2m0-13c3-2.5 6.5-3 9-2v13c-3-1-6-.5-9 2" })]
  };

  function Icon({ name, className = "icon" }) {
    return h("svg", {
      className,
      viewBox: "0 0 24 24",
      width: "1em",
      height: "1em",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 1.7,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      focusable: "false",
      "aria-hidden": "true"
    }, paths[name] || []);
  }

  window.Icon = Icon;
})();
