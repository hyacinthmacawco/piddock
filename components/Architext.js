(function () {
  const h = React.createElement;
  function Architext(p) {
    const v = p.value || p.architext || { genres: [], poeticForm: "", wordCounts: [] };
    const change = p.onChange || p.onArchitextChange || (() => {});
    const genres = Array.isArray(v.genres) ? v.genres : [];
    const counts = v.wordCounts || [];
    const wordCount = Number(p.wordCount) || 0;
    const maxWords = Math.max(1, ...counts.map(x => Number(x.words) || 0));
    const position = Math.max(0, Math.min(100, wordCount / maxWords * 100));

    function updateGenre(id, changes) {
      change({ ...v, genres: genres.map(g => g.id === id ? { ...g, ...changes } : g) });
    }
    function addGenre() {
      change({ ...v, genres: genres.concat({ id: "genre-" + Date.now() + "-" + genres.length, name: "", color: "#d9e8ff" }) });
    }
    function deleteGenre(id) {
      change({ ...v, genres: genres.filter(g => g.id !== id) });
    }

    const genreItems = genres.map(g => h("div", { className: "genre-item", key: g.id },
      h("input", { type: "color", value: g.color || "#d9e8ff", onChange: e => updateGenre(g.id, { color: e.target.value }), "aria-label": "Genre highlight colour" }),
      h("input", { type: "text", value: g.name, placeholder: "Genre", onChange: e => updateGenre(g.id, { name: e.target.value }), "aria-label": "Genre" }),
      h("button", { type: "button", className: "delete-genre", onClick: () => deleteGenre(g.id), "aria-label": "Delete genre" }, h("span", null, "×"))
    ));

    const wordCountPoints = counts.map(x => h("div", { className: "word-count-point", key: x.id },
      h("span", { className: "word-count-type" }, x.type),
      h("span", { className: "word-count-dot" }),
      h("label", { className: "word-count-value" },
        h("input", {
          type: "number", min: "0", step: "1", value: x.words,
          onChange: e => change({ ...v, wordCounts: counts.map(y => y.id === x.id ? { ...y, words: e.target.value } : y) }),
          "aria-label": x.type + " average word count"
        }),
        h("span", null, "words")
      )
    ));

    return h("section", { className: "transtext-tab-panel architext-panel", "aria-label": "Architext" },
      h("section", { className: "architext-genres" },
        h("div", { className: "architext-section-heading" },
          h("h3", null, "Genres"),
          h("button", { type: "button", className: "add-genre", onClick: addGenre, "aria-label": "Add genre" }, "+")
        ),
        genreItems
      ),
      h("label", { className: "architext-field" },
        h("span", null, "Poetic Form"),
        h("input", { type: "text", value: v.poeticForm || "", placeholder: "Poetic Form", onChange: e => change({ ...v, poeticForm: e.target.value }) })
      ),
      h("section", { className: "architext-word-count" },
        h("h3", null, "Word Count"),
        h("div", { className: "word-count-scale-scroll" },
          h("div", { className: "word-count-scale" },
            h("div", { className: "word-count-scale-line" }),
            wordCountPoints,
            h("span", { className: "word-count-current-point", style: { left: "calc(8% + " + (position * 0.84) + "%)" }, "aria-label": "Current text word count position" })
          )
        ),
        h("p", { className: "word-count-current-label" }, wordCount.toLocaleString() + " words in text")
      )
    );
  }
  window.Architext = Architext;
})();