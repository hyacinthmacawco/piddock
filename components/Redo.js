(function () {
  const h = React.createElement;
  function Redo({ onClick, disabled = false }) {
    return h("button", {
      type: "button",
      className: "history-action",
      onClick,
      disabled: disabled,
      title: "Redo",
      "aria-label": "Redo"
    }, h(Icon, { name: "redo" }));
  }
  window.Redo = Redo;
})();