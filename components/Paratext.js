(function () {
  const h = React.createElement;
  function Paratext(props) {
    const value = props.value || props.paratext || { title: "", preface: "", reviews: [] };
    const change = props.onChange || props.onParatextChange || (() => {});
    function update(field, nextValue) { change({ ...value, [field]: nextValue }); }
    const annotations = props.annotations || [];
    const text = props.text || "";
    function highlighted(types) {
      return annotations.filter(item => types.includes(item.type)).map(item => ({ id: item.id, text: text.slice(item.start, item.end) }));
    }
    function addReview() { change({ ...value, reviews: (value.reviews || []).concat({ id: "review-" + Date.now(), title: "", url: "", text: "", color: "#d9e8ff" }) }); }
    function updateReview(id, changes) { change({ ...value, reviews: (value.reviews || []).map(item => item.id === id ? { ...item, ...changes } : item) }); }
    function deleteReview(id) { change({ ...value, reviews: (value.reviews || []).filter(item => item.id !== id) }); }
    function reviewHref(url) { const next = (url || "").trim(); const lower = next.toLowerCase(); return next ? (lower.startsWith("http://") || lower.startsWith("https://") ? next : "https://" + next) : ""; }
    const reviews = value.reviews || [];
    return h("section", { className: "transtext-tab-panel paratext-panel", "aria-label": "Paratext" },
      h("div", { className: "paratext-field" },
        h(PiddockElement, { title: "Title", color: value.titleColor, onColorChange: color => update("titleColor", color), texts: highlighted(["paratext-title"]), onDeleteText: props.onDeleteAnnotation },
          h("div", { className: "paratext-highlight-row" }, h("input", { type: "text", value: value.title || "", placeholder: "Title", onChange: event => update("title", event.target.value) }))
        )
      ),
      h("div", { className: "paratext-field" },
        h(PiddockElement, { title: "Preface", color: value.prefaceColor, onColorChange: color => update("prefaceColor", color), texts: highlighted(["paratext-preface"]), onDeleteText: props.onDeleteAnnotation },
          h("div", { className: "paratext-highlight-row" }, h("textarea", { value: value.preface || "", rows: 4, placeholder: "Preface", onChange: event => update("preface", event.target.value) }))
        )
      ),
      h(Chapters, { items: props.chapters || [], onChange: props.onChaptersChange, onAdd: props.onAddChapter, onSelect: props.onSelectChapter, selectedId: props.selectedChapterId, annotations, text, onDeleteAnnotation: props.onDeleteAnnotation }),
      h(Prompt, { value: props.prompt, onChange: props.onPromptChange, color: props.promptColor, onColorChange: props.onPromptColorChange, annotations, text, onDeleteAnnotation: props.onDeleteAnnotation }),
      h("section", { className: "reviews-section" },
        h(PiddockElement, { title: "Reviews", onAdd: addReview, texts: highlighted(["paratext-review"]), onDeleteText: props.onDeleteAnnotation },
          h("div", { className: "reviews-list" }, reviews.map((review, index) => h("div", { className: "review-item", key: review.id },
          h(HighlightSelector, { value: review.color || "#f2e5d5", onChange: color => updateReview(review.id, { color }), ariaLabel: "Highlight colour for review " + (index + 1) }),
          h("div", { className: "review-content" },
            h("input", { className: "review-title", type: "text", value: review.title || "", placeholder: "Review title", "aria-label": "Review title " + (index + 1), onChange: event => updateReview(review.id, { title: event.target.value }) }),
            h("div", { className: "review-link-row" },
              h("input", { className: "review-url", type: "text", value: review.url || "", placeholder: "Review URL", "aria-label": "Review URL " + (index + 1), onChange: event => updateReview(review.id, { url: event.target.value }) }),
              reviewHref(review.url) ? h("a", { href: reviewHref(review.url), target: "_blank", rel: "noopener noreferrer", className: "review-open-link" }, "Open") : null),
            h("textarea", { value: review.text || "", rows: 3, placeholder: "Review", "aria-label": "Review " + (index + 1), onChange: event => updateReview(review.id, { text: event.target.value }) })),
          h("button", { type: "button", className: "delete-review", onClick: () => deleteReview(review.id), "aria-label": "Delete review " + (index + 1), title: "Delete review" }, h(Icon, { name: "trash-2" }))
          )))
        )
      )
    );
  }
  window.Paratext = Paratext;
})();