(function () {
  const h = React.createElement;
  function Open({ onOpen }) {
    const inputRef = React.useRef(null);
    function readFile(event) {
      const file = event.target.files && event.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const project = JSON.parse(reader.result);
          const data = project && project.format === "piddock" && project.version === 1 ? project.data : null;
          const required = ["text", "annotations", "fictionalizations", "highlights", "allusions", "allusionColor", "narrativeParts", "narrativeHighlights", "paratext", "architext", "annotationRecords"];
          if (!data || required.some(key => !(key in data)) || typeof data.text !== "string" ||
            !Array.isArray(data.annotations) || !Array.isArray(data.fictionalizations) ||
            !Array.isArray(data.highlights) || !Array.isArray(data.allusions) ||
            !Array.isArray(data.narrativeParts) || !Array.isArray(data.narrativeHighlights) ||
            !Array.isArray(data.annotationRecords) || !data.paratext || !Array.isArray(data.paratext.reviews) ||
            !data.architext || !Array.isArray(data.architext.genres) || !Array.isArray(data.architext.wordCounts)) {
            throw new Error("This is not a valid Piddock project file.");
          }
          onOpen(data);
        } catch (error) { window.alert(error.message || "Unable to open this Piddock project."); }
        event.target.value = "";
      };
      reader.onerror = () => window.alert("The selected project file could not be read.");
      reader.readAsText(file);
    }
    return h(React.Fragment, null,
      h("button", { type: "button", className: "project-action", onClick: () => inputRef.current && inputRef.current.click(), title: "Open project", "aria-label": "Open project" }, h(Icon, { name: "folder" })),
      h("input", { ref: inputRef, type: "file", accept: ".pdk,application/json", hidden: true, onChange: readFile })
    );
  }
  window.Open = Open;
})();