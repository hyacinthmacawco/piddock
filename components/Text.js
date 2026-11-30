(function () {
  const h = React.createElement;

  function Text({ value, onChange, highlights, fictionalizations, onSelectionChange }) {
    const editorRef = React.useRef(null);
    const overlayRef = React.useRef(null);

    function readSelection() {
      const editor = editorRef.current;
      if (!editor) return;
      const start = editor.selectionStart;
      const end = editor.selectionEnd;
      onSelectionChange(start === end ? null : { start, end });
    }

    React.useEffect(() => {
      const editor = editorRef.current;
      if (!editor) return;

      // Textarea selections, including mobile long-press selections, are
      // reported through the document-level selectionchange event.
      function handleSelectionChange() {
        if (document.activeElement === editor) readSelection();
      }

      document.addEventListener("selectionchange", handleSelectionChange);
      return () => document.removeEventListener("selectionchange", handleSelectionChange);
    }, [onSelectionChange]);

    function syncScroll(event) {
      if (!overlayRef.current) return;
      overlayRef.current.scrollTop = event.target.scrollTop;
      overlayRef.current.scrollLeft = event.target.scrollLeft;
    }

    const byId = new Map(fictionalizations.map((item) => [item.id, item]));
    const ordered = highlights
      .filter((item) => item.start >= 0 && item.end <= value.length && item.end > item.start && byId.has(item.fictionalizationId))
      .slice()
      .sort((a, b) => a.start - b.start);

    const pieces = [];
    let cursor = 0;
    ordered.forEach((item) => {
      if (item.start < cursor) return;
      if (item.start > cursor) pieces.push(h("span", { key: "plain-" + cursor }, value.slice(cursor, item.start)));
      const fictionalization = byId.get(item.fictionalizationId);
      pieces.push(h("mark", {
        key: "mark-" + item.id,
        style: { backgroundColor: fictionalization.color },
        title: fictionalization.fictionalization + " → " + fictionalization.fictionalized + (fictionalization.context ? "\\n" + fictionalization.context : "")
      }, value.slice(item.start, item.end)));
      cursor = item.end;
    });
    if (cursor < value.length) pieces.push(h("span", { key: "plain-" + cursor }, value.slice(cursor)));
    if (!value) pieces.push(h("span", { key: "empty" }, "\\u00a0"));

    return h("div", { className: "text-editor-wrap" },
      h("div", {
        className: "text-highlight-layer",
        ref: overlayRef,
        "aria-hidden": "true"
      }, pieces),
      h("textarea", {
        ref: editorRef,
        className: "text-editor",
        "aria-label": "Write your fiction",
        placeholder: "...",
        value,
        onChange: (event) => onChange(event.target.value),
        onSelect: readSelection,
        onMouseUp: readSelection,
        onTouchEnd: readSelection,
        onKeyUp: readSelection,
        onScroll: syncScroll,
        spellCheck: true
      })
    );
  }

  window.Text = Text;
})();