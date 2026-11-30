(function () {
  const h = React.createElement;
  function Hypertext({ fictionalizations, onFictionalizationsChange, onAddFictionalization, wordCount, targetWordCount, onTargetWordCountChange }) {
    const target = Math.max(0, Number(targetWordCount) || 0);
    const percentage = target ? Math.round((wordCount / target) * 100) + "%" : "—";
    return h("section", { className: "transtext-tab-panel hypertext-panel", "aria-label": "Hypertext" },
      h(Fictionalizations, { items: fictionalizations, onChange: onFictionalizationsChange, onAdd: onAddFictionalization }),
      h("section", { className: "hypertext-word-count" },
        h("h3", null, "Word Count"),
        h("div", { className: "word-count-summary" },
          h("strong", null, wordCount.toLocaleString()),
          h("span", null, "words"),
          h("span", { className: "word-count-percentage" }, percentage)
        ),
        h("label", { className: "word-count-target" },
          h("span", null, "Target word count"),
          h("input", { type: "number", min: "0", step: "1", value: targetWordCount, onChange: (event) => onTargetWordCountChange(event.target.value), "aria-label": "Target word count" })
        )
      )
    );
  }
  window.Hypertext = Hypertext;
})();