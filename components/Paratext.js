(function () {
  const h = React.createElement;
  function Paratext({ value, onChange }) {
    function updateReviews(reviews) { onChange({ ...value, reviews }); }
    return h("section", { className: "transtext-tab-panel paratext-panel", "aria-label": "Paratext" },
      h(Peritext, { value, onChange }),
      h(Epitext, { reviews: value.reviews, onChange: updateReviews })
    );
  }
  window.Paratext = Paratext;
})();