(function () {
  const h = React.createElement;

  function Context({ isOpen, fictionalizations, onFictionalizationsChange, onAddFictionalization }) {
    return h(
      "aside",
      {
        className: "context-sidebar" + (isOpen ? " is-open" : ""),
        "aria-hidden": !isOpen,
        "aria-label": "Context"
      },
      h("div", { className: "context-heading" },
        h("h3", null, "Fictionalizations"),
        h(Fictionalizations, {
          items: fictionalizations,
          onChange: onFictionalizationsChange,
          onAdd: onAddFictionalization
        })
      )
    );
  }

  window.Context = Context;
})();