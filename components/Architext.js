(function () {
  const h = React.createElement;
  function Architext({ value, onChange }) {
    const wordCounts = value.wordCounts || [];
    function updateWordCount(id, words) {
      onChange({ ...value, wordCounts: wordCounts.map((item) => item.id === id ? { ...item, words } : item) });
    }
    return h("section", { className: "transtext-tab-panel architext-panel", "aria-label": "Architext" },
      h("label", { className: "architext-field" },
        h("span", null, "Genres"),
        h("textarea", { rows: 2, value: value.genres || "", placeholder: "Genres", onChange: (event) => onChange({ ...value, genres: event.target.value }) })
      ),
      h("label", { className: "architext-field" },
        h("span", null, "Literary Types"),
        h("textarea", { rows: 2, value: value.literatureTypes || "", placeholder: "Literary Types", onChange: (event) => onChange({ ...value, literatureTypes: event.target.value }) })
      ),
      h("label", { className: "architext-field poetic-form-field" },
        h("span", null, "Poetic Form"),
        h("textarea", { rows: 2, value: value.poeticForm || "", placeholder: "Poetic Form", onChange: (event) => onChange({ ...value, poeticForm: event.target.value }) })
      ),
      h("section", { className: "architext-word-count" },
        h("h3", null, "Word Count"),
        h("div", { className: "word-count-scale" },
          h("div", { className: "word-count-scale-line" }),
          wordCounts.map((item) => h("div", { className: "word-count-point", key: item.id },
            h("span", { className: "word-count-type" }, item.type),
            h("span", { className: "word-count-dot", "aria-hidden": "true" }),
            h("label", { className: "word-count-value" },
              h("input", { type: "number", min: "0", step: "1", value: item.words, onChange: (event) => updateWordCount(item.id, event.target.value), "aria-label": item.type + " average word count" }),
              h("span", null, "words")
            )
          ))
        )
      )
    );
  }
  window.Architext = Architext;
})();