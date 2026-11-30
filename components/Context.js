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
      h(Fictionalizations, {
        items: fictionalizations,
        onChange: onFictionalizationsChange,
        onAdd: onAddFictionalization
      })
    );
  }

  window.Context = Context;
})();