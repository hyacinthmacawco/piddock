(function () {
  const h = React.createElement;

  function Text({ value, onChange }) {
    return h("textarea", {
      className: "text-editor",
      "aria-label": "Write your fiction",
      placeholder: "Begin writing…",
      value,
      onChange: (event) => onChange(event.target.value),
      spellCheck: true
    });
  }

  window.Text = Text;
})();
