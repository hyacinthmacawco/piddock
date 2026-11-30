(function () {
  const h = React.createElement;

  function Text({ value, onChange, highlights, fictionalizations, allusions, allusionColor, onSelectionChange, onHoverContext }) {
    const editorRef = React.useRef(null);
    const overlayRef = React.useRef(null);

    function caretPoint(offset) {
      const editor = editorRef.current;
      if (!editor) return null;
      const mirror = document.createElement("div");
      const computed = window.getComputedStyle(editor);
      ["font", "letterSpacing", "lineHeight", "textAlign", "textIndent", "textTransform", "wordSpacing", "paddingTop", "paddingRight", "paddingBottom", "paddingLeft", "borderTopWidth", "borderRightWidth", "borderBottomWidth", "borderLeftWidth", "boxSizing", "whiteSpace", "overflowWrap", "wordBreak"].forEach((key) => {
        mirror.style[key] = computed[key];
      });
      mirror.style.position = "fixed";
      mirror.style.visibility = "hidden";
      mirror.style.left = "-10000px";
      mirror.style.top = "0";
      mirror.style.width = editor.clientWidth + "px";
      mirror.style.height = "auto";
      mirror.style.overflow = "visible";
      mirror.textContent = value.slice(0, offset);
      const marker = document.createElement("span");
      marker.textContent = value.slice(offset, offset + 1) || "\u200b";
      mirror.appendChild(marker);
      document.body.appendChild(mirror);
      const rect = marker.getBoundingClientRect();
      const mirrorRect = mirror.getBoundingClientRect();
      const editorRect = editor.getBoundingClientRect();
      const point = {
        x: editorRect.left + rect.left - mirrorRect.left,
        y: editorRect.top + rect.bottom - mirrorRect.top - editor.scrollTop
      };
      mirror.remove();
      return point;
    }

    function findHoveredOffset(clientX, clientY) {
      const layer = overlayRef.current;
      if (!layer) return null;
      const marks = layer.querySelectorAll("mark[data-start]");
      for (const mark of marks) {
        const node = mark.firstChild;
        if (!node || node.nodeType !== Node.TEXT_NODE) continue;
        const range = document.createRange();
        for (let index = 0; index < node.textContent.length; index++) {
          range.setStart(node, index);
          range.setEnd(node, index + 1);
          const rect = range.getBoundingClientRect();
          if (clientX >= rect.left && clientX <= rect.right && clientY >= rect.top && clientY <= rect.bottom) {
            return Number(mark.dataset.start) + index;
          }
        }
      }
      return null;
    }

    function readSelection() {
      const editor = editorRef.current;
      if (!editor) return;
      const start = editor.selectionStart;
      const end = editor.selectionEnd;
      if (start !== end) onSelectionChange({ start, end, position: caretPoint(end) });
      else {
        onSelectionChange(null);
        onHoverContext(start, caretPoint(start));
      }
    }

    React.useEffect(() => {
      const editor = editorRef.current;
      if (!editor) return;
      function handleSelectionChange() {
        if (document.activeElement === editor) readSelection();
      }
      document.addEventListener("selectionchange", handleSelectionChange);
      return () => document.removeEventListener("selectionchange", handleSelectionChange);
    }, [onSelectionChange, value]);

    function syncScroll(event) {
      if (!overlayRef.current) return;
      overlayRef.current.scrollTop = event.target.scrollTop;
      overlayRef.current.scrollLeft = event.target.scrollLeft;
    }

    const fictionalizationById = new Map(fictionalizations.map((item) => [item.id, item]));
    const ranges = [];
    highlights.forEach((item) => {
      const entry = fictionalizationById.get(item.fictionalizationId);
      if (entry) ranges.push({ ...item, color: entry.color, kind: "fictionalization", label: entry.fictionalization + " → " + entry.fictionalized });
    });
    allusions.forEach((item) => ranges.push({ ...item, color: allusionColor, kind: "allusion", label: "Allusion: " + item.reference }));
    const ordered = ranges
      .filter((item) => item.start >= 0 && item.end <= value.length && item.end > item.start)
      .sort((a, b) => a.start - b.start || (a.kind === "allusion" ? -1 : 1));

    const pieces = [];
    let cursor = 0;
    ordered.forEach((item) => {
      if (item.start < cursor) return;
      if (item.start > cursor) pieces.push(h("span", { key: "plain-" + cursor }, value.slice(cursor, item.start)));
      pieces.push(h("mark", {
        key: "mark-" + item.kind + "-" + item.id,
        "data-start": item.start,
        style: { backgroundColor: item.color },
        title: item.label
      }, value.slice(item.start, item.end)));
      cursor = item.end;
    });
    if (cursor < value.length) pieces.push(h("span", { key: "plain-" + cursor }, value.slice(cursor)));

    return h("div", { className: "text-editor-wrap" },
      h("div", { className: "text-highlight-layer", ref: overlayRef, "aria-hidden": "true" }, pieces),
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
        onClick: readSelection,
        onMouseMove: (event) => {
          const editor = editorRef.current;
          if (editor && editor.selectionStart === editor.selectionEnd) {
            const hoveredOffset = findHoveredOffset(event.clientX, event.clientY);
            if (hoveredOffset !== null) onHoverContext(hoveredOffset, { x: event.clientX, y: event.clientY });
            else onHoverContext(null, null);
          }
        },
        onScroll: syncScroll,
        spellCheck: true
      })
    );
  }

  window.Text = Text;
})();