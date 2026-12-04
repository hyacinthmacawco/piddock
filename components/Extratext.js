(function () {
  const h = React.createElement;
  function Extratext(p) {
    const [draft, setDraft] = React.useState("");
    const [editingId, setEditingId] = React.useState(null);
    function create() {
      const title = draft.trim();
      if (!title) return;
      p.onCreateText(title);
      setDraft("");
    }
    return h("section", { className: "context-panel extratext-panel", "aria-label": "Extratext" },
      h("input", {
        className: "text-library-new", type: "text", value: draft, placeholder: "New text...",
        "aria-label": "New text", onChange: e => setDraft(e.target.value),
        onKeyDown: e => { if (e.key === "Enter") { e.preventDefault(); create(); } },
        onBlur: create
      }),
      h("div", { className: "text-library-list" }, p.texts.map(item =>
        h("div", {
          className: "text-library-entry" + (p.currentTextId === item.id ? " is-active" : ""),
          key: item.id, style: { "--text-highlight": item.color || "#fff" }
        },
          h(HighlightSelector, {
            value: item.color || "#d9e8ff",
            onChange: color => p.onTextColorChange(item.id, color),
            ariaLabel: "Highlight colour for " + item.title
          }),
          editingId === item.id
            ? h("input", {
                autoFocus: true, className: "text-library-name-editor", type: "text",
                value: item.title,
                "aria-label": "Rename text",
                onChange: e => p.onRenameText(item.id, e.target.value),
                onBlur: () => setEditingId(null),
                onKeyDown: e => { if (e.key === "Enter") { e.preventDefault(); setEditingId(null); } }
              })
            : h("button", {
                type: "button",
                className: "text-library-item" + (p.currentTextId === item.id ? " is-active" : ""),
                onClick: () => p.onSelectText(item)
              }, item.title),
          h("button", {
            type: "button", className: "rename-text", title: "Rename text",
            "aria-label": "Rename " + item.title, onClick: () => setEditingId(item.id)
          }, h(Icon, { name: "pencil" })),
          h(Export, { data: item.data, title: item.title }),
          h("button", {
            type: "button", className: "delete-text", onClick: () => p.onDeleteText(item.id),
            title: "Delete text", "aria-label": "Delete " + item.title
          }, h(Icon, { name: "trash-2" }))
        )
      ))
    );
  }
  window.Extratext = Extratext;
})();