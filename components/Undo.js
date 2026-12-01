(function () {
  const h = React.createElement;
  function Undo({ onClick, disabled = false }) {
    return h("button", {
      type: "button",
      className: "history-action",
      onClick,
      disabled: disabled,
      title: "Undo",
      "aria-label": "Undo"
    }, h(Icon, { name: "undo" }));
  }
  window.Undo = Undo;
})();