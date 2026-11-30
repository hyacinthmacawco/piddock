(function () {
  const h = React.createElement;
  function Architext({ value, onChange }) {
    return h("section", { className: "transtext-tab-panel architext-panel", "aria-label": "Architext" },
      h("label", { className: "architext-field" },
        h("span", null, "Genre"),
        h("textarea", { rows: 2, value: value.genre, placeholder: "Genre", onChange: (event) => onChange({ ...value, genre: event.target.value }) })
      ),
      h("label", { className: "architext-field" },
        h("span", null, "Literature Type"),
        h("textarea", { rows: 2, value: value.literatureType, placeholder: "Literature Type", onChange: (event) => onChange({ ...value, literatureType: event.target.value }) })
      )
    );
  }
  window.Architext = Architext;
})();