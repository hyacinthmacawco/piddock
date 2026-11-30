(function () {
  const h = React.createElement;

  function Architext(props) {
    const value = props.value || props.architext || {
      genres: [],
      poeticForm: "",
      wordCounts: []
    };
    const change = props.onChange || props.onArchitextChange || (() => {});
    const genres = Array.isArray(value.genres) ? value.genres : [];
    const counts = value.wordCounts || [];
    const selectedCategory = value.selectedLengthCategory || (counts[0] && counts[0].id);
    const selectedCount = counts.find(item => item.id === selectedCategory);
    const percentage = selectedCount && Number(selectedCount.words) > 0 ? Math.round((wordCount / Number(selectedCount.words)) * 100) + "%" : "—";
    const wordCount = Number(props.wordCount) || 0;

    function randomColor() {
      const channel = () => Math.floor(75 + Math.random() * 170)
        .toString(16)
        .padStart(2, "0");
      return "#" + channel() + channel() + channel();
    }

    function updateGenre(id, changes) {
      change({
        ...value,
        genres: genres.map(genre =>
          genre.id === id ? { ...genre, ...changes } : genre
        )
      });
    }

    function addGenre() {
      change({
        ...value,
        genres: genres.concat({
          id: "genre-" + Date.now() + "-" + genres.length,
          name: "",
          color: randomColor()
        })
      });
    }

    function deleteGenre(id) {
      change({
        ...value,
        genres: genres.filter(genre => genre.id !== id)
      });
    }

    function updateWordCount(id, rawValue) {
      const index = counts.findIndex(item => item.id === id);
      if (index < 0 || rawValue === "") return;

      const previous = index > 0 ? Number(counts[index - 1].words) : -1;
      const next = index < counts.length - 1
        ? Number(counts[index + 1].words)
        : Infinity;
      const nextValue = Number(rawValue);

      if (
        !Number.isFinite(nextValue) ||
        nextValue < 0 ||
        nextValue <= previous ||
        nextValue >= next
      ) {
        return;
      }

      change({
        ...value,
        wordCounts: counts.map(item =>
          item.id === id ? { ...item, words: nextValue } : item
        )
      });
    }

    const genreItems = genres.map(genre =>
      h(
        "div",
        { className: "genre-item", key: genre.id },
        h("input", {
          type: "color",
          value: genre.color || "#d9e8ff",
          onChange: event => updateGenre(genre.id, { color: event.target.value }),
          "aria-label": "Genre highlight colour"
        }),
        h("input", {
          type: "text",
          value: genre.name,
          placeholder: "Genre",
          onChange: event => updateGenre(genre.id, { name: event.target.value }),
          "aria-label": "Genre"
        }),
        h(
          "button",
          {
            type: "button",
            className: "delete-genre",
            onClick: () => deleteGenre(genre.id),
            "aria-label": "Delete genre",
            title: "Delete genre"
          },
          h(Icon, { name: "trash-2" })
        )
      )
    );

    const wordCountPoints = counts.map(item =>
      h(
        "div",
        { className: "word-count-category", key: item.id },
        h("input", { type: "radio", name: "length-category", checked: selectedCategory === item.id, onChange: () => change({ ...value, selectedLengthCategory: item.id }), "aria-label": "Use " + item.type + " as length category" }),
        h("span", { className: "word-count-type" }, item.type),
        h(
          "label",
          { className: "word-count-value" },
          h("input", {
            type: "number",
            min: "0",
            step: "1",
            value: item.words,
            onChange: event => updateWordCount(item.id, event.target.value),
            "aria-label": item.type + " average word count"
          }),
          h("span", null, "words")
        )
      )
    );

    return h(
      "section",
      {
        className: "transtext-tab-panel architext-panel",
        "aria-label": "Architext"
      },
      h(
        "section",
        { className: "architext-genres" },
        h(
          "div",
          { className: "architext-section-heading" },
          h("h2", null, "Genres"),
          h(
            "button",
            {
              type: "button",
              className: "add-genre",
              onClick: addGenre,
              "aria-label": "Add genre"
            },
            h(Icon, { name: "plus" })
          )
        ),
        genreItems
      ),
      h(
        "section",
        { className: "architext-form-section" },
        h("h2", null, "Form"),
        h("input", {
          className: "architext-poetic-form-input",
          type: "text",
          value: value.poeticForm || "",
          placeholder: "Poetic Form",
          onChange: event => change({ ...value, poeticForm: event.target.value }),
          "aria-label": "Poetic Form"
        })
      ),
      h(
        "section",
        { className: "architext-word-count" },
        h("h2", null, "Length Category"),
        h("div", { className: "length-word-count" }, h("strong", null, wordCount.toLocaleString()), h("span", null, " words"), h("span", { className: "word-count-percentage" }, percentage)),
        h("div", { className: "word-count-categories" }, wordCountPoints)
      )
    );
  }

  window.Architext = Architext;
})();
