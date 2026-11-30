(function () {
  const h = React.createElement;
  function New({ onClick, disabled = false }) {
    return h("button", {
      type: "button",
      className: "project-action",
      onClick,
      disabled: false,
      title: "New text",
      "aria-label": "New text"
    }, h(Icon, { name: "plus" }));
  }
  window.New = New;
})();