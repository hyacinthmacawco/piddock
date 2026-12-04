(function () {
  const h = React.createElement;
  function lines(items, fields) {
    return (items || []).map(item => fields.map(field => item[field] || "").filter(Boolean).join("\n")).filter(Boolean).join("\n\n");
  }
  function Export({ data, title }) {
    function exportMarkdown() {
      const sections = [
        ["Text", data.text || ""],
        ["Intertext", (data.allusions || []).map(item => [item.selectedText, item.hypotextName || item.reference, item.hypotextUrl, item.description].filter(Boolean).join("\n")).filter(Boolean).join("\n\n")],
        ["Hypertext", [
          lines(data.fictionalizations, ["fictionalization", "fictionalized", "description"]),
          "Serialization",
          (data.serializationParts || []).map((part, index) => "## " + (index + 1) + ". " + (part.name || "Untitled part") + "\\n\\n" + (part.text || "")).join("\\n\\n")
        ].filter(Boolean).join("\\n\\n")],
        ["Paratext", [data.paratext.title && "Title\n" + data.paratext.title, data.paratext.preface && "Preface\n" + data.paratext.preface, "Chapters\n" + (data.chapters || []).map((chapter, index) => "## " + (index + 1) + ". " + (chapter.name || "Untitled chapter") + "\n\n" + (chapter.text || "")).join("\n\n"), lines(data.paratext.reviews, ["title", "url", "text"])].filter(Boolean).join("\n\n")],
        ["Epitext", data.prompt ? "Prompt\n" + data.prompt : ""]
        ["Architext", ["Genres\n" + (data.architext.genres || []).map(item => item.name).filter(Boolean).join("\n"), data.architext.poeticForm && "Poetic Form\n" + data.architext.poeticForm, "Length Category\n" + (data.architext.wordCounts || []).map(item => (item.id === data.architext.selectedLengthCategory ? "Selected: " : "") + item.type + " (" + Number(item.words).toLocaleString() + " words)").join("\n")].filter(Boolean).join("\n\n")],
        ["Metatext", lines(data.narrativeParts, ["description"])]
      ];
      const markdown = sections.map(([title, content]) => "# " + title + "\n\n" + content).join("\n\n");
      const blob = new Blob([markdown], { type: "text/markdown;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      const exportTitle = typeof title === "string" ? title : (data.paratext && data.paratext.title ? data.paratext.title : "");
      const safeTitle = exportTitle.trim().replace(/[\\\\/:*?"<>|]/g, "").replace(/[. ]+$/g, "").trim();
      link.download = (safeTitle || "Untitled") + ".md";
      link.click();
      URL.revokeObjectURL(url);
    }
    return h("button", { type: "button", className: "project-action", onClick: exportMarkdown, title: "Export Markdown", "aria-label": "Export Markdown" }, h(Icon, { name: "download" }));
  }
  window.Export = Export;
})();