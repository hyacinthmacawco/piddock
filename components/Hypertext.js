(function () {
  const h = React.createElement;
  function Hypertext() {
    return h("section", { className: "transtext-tab-panel", "aria-label": "Hypertext" });
  }
  window.Hypertext = Hypertext;
})();