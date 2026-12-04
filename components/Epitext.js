(function () {
  const h = React.createElement;
  function Epitext({ reviews, onChange, prompt, onPromptChange, promptColor, onPromptColorChange }) {
    function addReview() { onChange(reviews.concat({ id: "review-" + Date.now() + "-" + reviews.length, title: "", url: "", text: "", color: "#" + [0,1,2].map(() => Math.floor(75 + Math.random() * 170).toString(16).padStart(2,"0")).join("") })); }
    function updateReview(id, changes) { onChange(reviews.map(review => review.id === id ? { ...review, ...changes } : review)); }
    function deleteReview(id) { onChange(reviews.filter(review => review.id !== id)); }
    function reviewHref(url) { const value = (url || "").trim(); return value ? (/^https?:\/\//i.test(value) ? value : "https://" + value) : ""; }
    return h("section", { className: "paratext-section epitext" },
      h("h2", { className: "epitext-heading" }, "Epitext"),
      h(Prompt, { value: prompt, onChange: onPromptChange, color: promptColor, onColorChange: onPromptColorChange }),
      h("div", { className: "paratext-section-heading" },
        h("h2", null, "Reviews"),
        h("button", { type: "button", className: "add-review", onClick: addReview, "aria-label": "Add review", title: "Add review" }, h(Icon, { name: "plus" }))
      ),
      h("div", { className: "reviews-list" },
        reviews.map((review, index) => h("div", { className: "review-item", key: review.id },
          h(HighlightSelector, { value: review.color || "#f2e5d5", onChange: color => updateReview(review.id, { color }), ariaLabel: "Highlight colour for review " + (index + 1) }),
          h("div", { className: "review-content" },
            h("input", { className: "review-title", type: "text", value: review.title || "", placeholder: "Review title", "aria-label": "Review title " + (index + 1), onChange: event => updateReview(review.id, { title: event.target.value }) }),
            h("div", { className: "review-link-row" },
              h("input", { className: "review-url", type: "text", value: review.url || "", placeholder: "Review URL", "aria-label": "Review URL " + (index + 1), onChange: event => updateReview(review.id, { url: event.target.value }) }),
              reviewHref(review.url) ? h("a", { href: reviewHref(review.url), target: "_blank", rel: "noopener noreferrer", className: "review-open-link" }, "Open") : null
            ),
            h("textarea", { value: review.text, rows: 3, placeholder: "Review", "aria-label": "Review " + (index + 1), onChange: event => updateReview(review.id, { text: event.target.value }) })
          ),
          h("button", { type: "button", className: "delete-review", onClick: () => deleteReview(review.id), "aria-label": "Delete review " + (index + 1), title: "Delete review" },
            h(Icon, { name: "trash-2" })
          )
        ))
      )
    );
  }
  window.Epitext = Epitext;
})();
