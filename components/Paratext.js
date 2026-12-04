(function () {
  const h = React.createElement;

  function Paratext(props) {
    const value = props.value || props.paratext || {
      title: "",
      preface: "",
      reviews: []
    };
    const change = props.onChange || props.onParatextChange || (() => {});

    function update(field, nextValue) {
      change({ ...value, [field]: nextValue });
    }

    return h(
      "section",
      {
        className: "transtext-tab-panel paratext-panel",
        "aria-label": "Paratext"
      },
      h(
        "section",
        { className: "paratext-section peritext" },
        h("h2", null, "Peritext"),
        h(Chapters, { items: props.chapters || [], onChange: props.onChaptersChange, onAdd: props.onAddChapter, onSelect: props.onSelectChapter, selectedId: props.selectedChapterId }),
        h(
          "label",
          { className: "paratext-field" },
          h("h3", null, "Title"),
          h(
            "div",
            { className: "paratext-highlight-row" },
            h("input", {
              type: "color",
              value: value.titleColor || "#fce5cd",
              onChange: event => update("titleColor", event.target.value),
              "aria-label": "Title highlight colour"
            }),
            h("input", {
              type: "text",
              value: value.title || "",
              placeholder: "Title",
              onChange: event => update("title", event.target.value)
            })
          )
        ),
        h(
          "label",
          { className: "paratext-field" },
          h("h3", null, "Preface"),
          h(
            "div",
            { className: "paratext-highlight-row" },
            h("input", {
              type: "color",
              value: value.prefaceColor || "#d9ead3",
              onChange: event => update("prefaceColor", event.target.value),
              "aria-label": "Preface highlight colour"
            }),
            h("textarea", {
              value: value.preface || "",
              rows: 4,
              placeholder: "Preface",
              onChange: event => update("preface", event.target.value)
            })
          )
        )
      ),
      h(Epitext, { reviews: value.reviews || [], onChange: reviews => change({ ...value, reviews }), prompt: props.prompt, onPromptChange: props.onPromptChange })
    );
  }

  window.Paratext = Paratext;
})();
