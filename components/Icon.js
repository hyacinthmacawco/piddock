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
    "book-open": [h("path", { d: "M12 7v14M12 7C9 4.5 5.5 4 3 5v13c3-1 6-.5 9 2m0-13c3-2.5 6.5-3 9-2v13c-3-1-6-.5-9 2" })],
    "book-blank": [h("path", { d: "M12 6v15M12 6C9 3.5 5.5 3 3 4v14c3-1 6-.5 9 2m0-14c3-2.5 6.5-3 9-2v14c-3-1-6-.5-9 2" })],
    "book-lines": [h("path", { d: "M12 6v15M12 6C9 3.5 5.5 3 3 4v14c3-1 6-.5 9 2m0-14c3-2.5 6.5-3 9-2v14c-3-1-6-.5-9 2" }),h("path",{d:"M6 8h3M6 11h3M15 8h3M15 11h3"})],
    save: [h("path", { d: "M5 3h12l4 4v14H3V3h2zm2 0v6h10V3M7 21v-8h10v8" })],
    undo: [h("path", { d: "M9 14 4 9l5-5M4 9h10a6 6 0 0 1 0 12h-2" })],
    redo: [h("path", { d: "m15 14 5-5-5-5m5 5H10a6 6 0 0 0 0 12h2" })],
    folder: [h("path", { d: "M3 6a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6z" })],
    "page-blank": [h("path", { d: "M6 3h9l4 4v14H6zM15 3v4h4" })],
    "page-lines": [h("path", { d: "M6 3h9l4 4v14H6zM15 3v4h4" }), h("path", { d: "M9 11h7M9 15h7M9 19h7" })],
    download: [h("path", { d: "M12 3v12m-5-5 5 5 5-5M4 19v2h16v-2" })]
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
