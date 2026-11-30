(function () {
  const h = React.createElement;

  function Context({ isOpen }) {
    return h(
      "aside",
      {
        className: "context-sidebar" + (isOpen ? " is-open" : ""),
        "aria-hidden": !isOpen,
        "aria-label": "Context"
      },
      h("h3", null, "Fictionalizations")
    );
  }

  window.Context = Context;
})();
