(function () {
  const h = React.createElement;
  function Peritext({ value, onChange }) {
    function update(field, nextValue) { onChange({ ...value, [field]: nextValue }); }
    return h("section", { className: "paratext-section peritext" },
      h("h3", null, "Peritext"),
      h("label", { className: "paratext-field" },
        h("span", null, "Title"),
        h("textarea", { value: value.title, rows: 1, placeholder: "Title", onChange: (event) => update("title", event.target.value) })
      ),
      h("label", { className: "paratext-field" },
        h("span", null, "Preface"),
        h("textarea", { value: value.preface, rows: 4, placeholder: "Preface", onChange: (event) => update("preface", event.target.value) })
      )
    );
  }
  window.Peritext = Peritext;
})();