(function () {
  const h = React.createElement;
  function FileManager({ onImport }) {
    const input = React.useRef(null);
    return h(React.Fragment, null,
      h("button", { type: "button", className: "project-action", title: "Import .txt or .md into Extratext", "aria-label": "Import text file", onClick: () => input.current && input.current.click() }, h(Icon, { name: "folder" })),
      h("input", { ref: input, type: "file", accept: ".txt,.md,text/plain,text/markdown", hidden: true, onChange: event => { const file = event.target.files && event.target.files[0]; if (file) onImport(file); event.target.value = ""; } })
    );
  }
  window.FileManager = FileManager;
})();