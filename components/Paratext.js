(function () {
  const h = React.createElement;
  function Paratext(props) {
    const value = props.value || props.paratext || { title: "", preface: "", reviews: [] };
    const change = props.onChange || props.onParatextChange || (() => {});
    function update(field, nextValue) { change({ ...value, [field]: nextValue }); }
    const peritextTexts = (props.annotations || []).filter(item => ["paratext-title","paratext-preface","chapter"].includes(item.type)).map(item => ({id:item.id,text:(props.text || "").slice(item.start,item.end)}));
    const epitextTexts = (props.annotations || []).filter(item => ["paratext-review","prompt"].includes(item.type)).map(item => ({id:item.id,text:(props.text || "").slice(item.start,item.end)}));
    return h("section", { className: "transtext-tab-panel paratext-panel", "aria-label": "Paratext" },
      h(TranstextSubcategory, { title: "Peritext", texts: peritextTexts },
        h(React.Fragment, null,
          h("label", { className: "paratext-field" }, h(TranstextElement, { title: "Title" }),
            h("div", { className: "paratext-highlight-row" },
              h(HighlightSelector, { value: value.titleColor || "#fce5cd", onChange: color => update("titleColor", color), ariaLabel: "Title highlight colour" }),
              h("input", { type: "text", value: value.title || "", placeholder: "Title", onChange: event => update("title", event.target.value) }))),
          h("label", { className: "paratext-field" }, h(TranstextElement, { title: "Preface" }),
            h("div", { className: "paratext-highlight-row" },
              h(HighlightSelector, { value: value.prefaceColor || "#d9ead3", onChange: color => update("prefaceColor", color), ariaLabel: "Preface highlight colour" }),
              h("textarea", { value: value.preface || "", rows: 4, placeholder: "Preface", onChange: event => update("preface", event.target.value) }))),
          h(Chapters, { items: props.chapters || [], onChange: props.onChaptersChange, onAdd: props.onAddChapter, onSelect: props.onSelectChapter, selectedId: props.selectedChapterId })
        )
      ),
      h(Epitext, { reviews: value.reviews || [], onChange: reviews => change({ ...value, reviews }), prompt: props.prompt, onPromptChange: props.onPromptChange, promptColor: props.promptColor, onPromptColorChange: props.onPromptColorChange, annotations: props.annotations, text: props.text, texts: epitextTexts })
    );
  }
  window.Paratext = Paratext;
})();