(function () {
  const h = React.createElement;
  function Architext(p) {
    const v = p.value || p.architext || { genres: [], poeticForm: "", wordCounts: [] };
    const change = p.onChange || p.onArchitextChange || (() => {});
    const genres = Array.isArray(v.genres) ? v.genres : [];
    const counts = v.wordCounts || [];
    const wordCount = Number(p.wordCount) || 0;

    function randomColor() { const channel = () => Math.floor(75 + Math.random() * 170).toString(16).padStart(2, "0"); return "#" + channel() + channel() + channel(); }
    function updateGenre(id, changes) { change({ ...v, genres: genres.map(g => g.id === id ? { ...g, ...changes } : g) }); }
    function addGenre() { change({ ...v, genres: genres.concat({ id: "genre-" + Date.now() + "-" + genres.length, name: "", color: randomColor() }) }); }
    function deleteGenre(id) { change({ ...v, genres: genres.filter(g => g.id !== id) }); }
    function updateWordCount(id, rawValue) {
      const index = counts.findIndex(item => item.id === id);
      if (index < 0) return;
      if (rawValue === "") return;
      const previous = index > 0 ? Number(counts[index - 1].words) : -1;
      const next = index < counts.length - 1 ? Number(counts[index + 1].words) : Infinity;
      const value = Number(rawValue);
      if (!Number.isFinite(value) || value < 0 || value <= previous || value >= next) return;
      change({ ...v, wordCounts: counts.map(item => item.id === id ? { ...item, words: value } : item) });
    }

    const genreItems = genres.map(g => h("div", { className: "genre-item", key: g.id },
      h("input", { type: "color", value: g.color || "#d9e8ff", onChange: e => updateGenre(g.id, { color: e.target.value }), "aria-label": "Genre highlight colour" }),
      h("input", { type: "text", value: g.name, placeholder: "Genre", onChange: e => updateGenre(g.id, { name: e.target.value }), "aria-label": "Genre" }),
      h("button", { type: "button", className: "delete-genre", onClick: () => deleteGenre(g.id), "aria-label": "Delete genre", title: "Delete genre" },
        h("i", { "data-lucide": "trash-2", "aria-hidden": "true" })
      )
    ));

    const wordCountPoints = counts.map((x) => h("div", { className: "word-count-category", key: x.id },
      h("span", { className: "word-count-type" }, x.type),
      h("label", { className: "word-count-value" },
        h("input", { type: "number", min: "0", step: "1", value: x.words, onChange: e => updateWordCount(x.id, e.target.value), "aria-label": x.type + " average word count" }),
        h("span", null, "words")
      )
    ));

    return h("section", { className: "transtext-tab-panel architext-panel", "aria-label": "Architext" },
      h("section", { className: "architext-genres" },
        h("div", { className: "architext-section-heading" },
          h("h3", null, "Genres"),
          h("button", { type: "button", className: "add-genre", onClick: addGenre, "aria-label": "Add genre" }, h("i", { "data-lucide": "plus", "aria-hidden": "true" }))
        ),
        genreItems
      ),
      h("section", { className: "architext-form-section" },
        h("h3", null, "Form"),
        h("input", { className: "architext-form-input", type: "text", value: v.poeticForm || "", placeholder: "Poetic Form", onChange: e => change({ ...v, poeticForm: e.target.value }), "aria-label": "Poetic Form" })
      ),
      h("section", { className: "architext-word-count" },
        h("h3", null, "Length Category"),
        h("div", { className: "length-word-count" }, wordCount.toLocaleString()),
        h("div", { className: "word-count-categories" }, wordCountPoints)
      )
    );
  }
  window.Architext = Architext;
})();
