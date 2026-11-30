(function () {
  const h = React.createElement;

  function Text({ value, onChange, activeTab, annotationStyles, onSelectionChange, onHoverContext, onAnnotatedTextChange }) {
    const editorRef = React.useRef(null);
    const [syllableCounterReady, setSyllableCounterReady] = React.useState(!!window.syllableCount);
    const [editorScrollTop, setEditorScrollTop] = React.useState(0);
    const styleById = new Map(annotationStyles.map((item) => [item.id, item]));
    const activeType = activeTab === "Intertext" ? "allusion" : activeTab === "Hypertext" ? "fictionalization" : activeTab === "Metatext" ? "narrative" : activeTab === "Paratext" ? "paratext" : activeTab === "Architext" ? "genre" : null;
    const showSyllables = activeTab === "Architext";

    React.useEffect(() => {
      if (window.syllableCount) {
        setSyllableCounterReady(true);
        return;
      }
      const ready = () => setSyllableCounterReady(true);
      window.addEventListener("syllable-counter-ready", ready);
      return () => window.removeEventListener("syllable-counter-ready", ready);
    }, []);

    function textColorFor(background) {
      const match = (background || "").match(/^#([0-9a-f]{6})$/i);
      if (!match) return "#282724";
      const hex = match[1];
      const channels = [0, 2, 4].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(c => c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
      const luminance = 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
      return luminance < 0.42 ? "#ffffff" : "#282724";
    }

    function editorText() {
      const editor = editorRef.current;
      return editor ? editor.textContent.replace(/\r\n?/g, "\n") : "";
    }

    function readAnnotationText() {
      const editor = editorRef.current;
      if (!editor) return;
      const values = {};
      editor.querySelectorAll("[data-annotation-id]").forEach((node) => {
        values[node.dataset.annotationId] = node.innerText;
      });
      onAnnotatedTextChange(values);
    }

    function updateHighlightVisibility() {
      const editor = editorRef.current;
      if (!editor) return;
      editor.querySelectorAll("[data-annotation-id]").forEach((node) => {
        const annotation = styleById.get(node.dataset.annotationId);
        if (!annotation) {
          node.style.backgroundColor = "transparent";
          node.dataset.highlightActive = "false";
          return;
        }
        const isActive = activeType === "paratext" ? annotation.type.startsWith("paratext-") : annotation.type === activeType;
        node.style.backgroundColor = isActive ? annotation.color : "transparent";
        node.dataset.highlightActive = isActive ? "true" : "false";
      });
    }

    React.useEffect(() => {
      const editor = editorRef.current;
      if (!editor) return;
      if (editorText() !== value) editor.textContent = value;
      updateHighlightVisibility();
    });

    function caretPosition(range) {
      if (!range) return null;
      const rect = range.getBoundingClientRect();
      const editorRect = editorRef.current.getBoundingClientRect();
      return { x: rect.left, y: rect.bottom, editorBottom: editorRect.bottom };
    }

    function makeTarget(range) {
      const savedRange = range.cloneRange();
      return {
        selectedText: savedRange.toString(),
        position: caretPosition(savedRange),
        apply(annotation) {
          const wrapper = document.createElement("span");
          wrapper.dataset.annotationId = annotation.id;
          wrapper.dataset.annotationType = annotation.type;
          const active = activeType === "paratext" ? annotation.type.startsWith("paratext-") : annotation.type === activeType;
          wrapper.style.backgroundColor = active ? annotation.color : "transparent";
          wrapper.style.color = active ? textColorFor(annotation.color) : "#282724";
          wrapper.appendChild(savedRange.extractContents());
          savedRange.insertNode(wrapper);
          const editor = editorRef.current;
          onChange(editorText());
          readAnnotationText();
          if (document.getSelection) {
            const selection = document.getSelection();
            selection.removeAllRanges();
          }
        },
        clear() {
          const editor = editorRef.current;
          if (!editor) return;
          const nodes = Array.from(editor.querySelectorAll("[data-annotation-id]"));
          nodes.forEach((node) => {
            try {
              if (savedRange.intersectsNode(node)) {
                const parent = node.parentNode;
                while (node.firstChild) parent.insertBefore(node.firstChild, node);
                parent.removeChild(node);
              }
            } catch (error) {}
          });
          onChange(editorText());
          readAnnotationText();
        }
      };
    }

    function readSelection() {
      const editor = editorRef.current;
      const selection = window.getSelection();
      if (!editor || !selection || selection.rangeCount === 0) return;
      const range = selection.getRangeAt(0);
      if (!editor.contains(range.commonAncestorContainer)) return;
      if (!range.collapsed && range.toString()) onSelectionChange(makeTarget(range));
      else onSelectionChange(null);
    }

    function handleKeyDown(event) {
      if (event.key !== "Enter") return;
      event.preventDefault();
      const editor = editorRef.current;
      const selection = window.getSelection();
      if (!editor || !selection || !selection.rangeCount) return;
      const range = selection.getRangeAt(0);
      if (!editor.contains(range.commonAncestorContainer)) return;
      const lineBreak = document.createTextNode("\n");
      range.deleteContents();
      range.insertNode(lineBreak);
      range.setStartAfter(lineBreak);
      range.collapse(true);
      selection.removeAllRanges();
      selection.addRange(range);
      handleInput();
    }

    function handleInput() {
      onChange(editorText());
      readAnnotationText();
      readSelection();
    }

    function handleMouseMove(event) {
      if (window.getSelection && !window.getSelection().isCollapsed) return;
      const eventElement = event.target.nodeType === Node.ELEMENT_NODE ? event.target : event.target.parentElement;
      const node = eventElement && eventElement.closest("[data-annotation-id]");
      if (!node || node.dataset.highlightActive !== "true") {
        onHoverContext(null, null);
        return;
      }
      const range = document.createRange();
      range.selectNodeContents(node);
      const rect = range.getBoundingClientRect();
      const savedRange = range.cloneRange();
      const target = {
        selectedText: savedRange.toString(),
        apply(annotation) {
          const wrapper = document.createElement("span");
          wrapper.dataset.annotationId = annotation.id;
          wrapper.dataset.annotationType = annotation.type;
          const active = activeType === "paratext" ? annotation.type.startsWith("paratext-") : annotation.type === activeType;
          wrapper.style.backgroundColor = active ? annotation.color : "transparent";
          wrapper.style.color = active ? textColorFor(annotation.color) : "#282724";
          wrapper.appendChild(savedRange.extractContents());
          savedRange.insertNode(wrapper);
          onChange(editorText());
          readAnnotationText();
        },
        clear() {
          const parent = node.parentNode;
          while (node.firstChild) parent.insertBefore(node.firstChild, node);
          parent.removeChild(node);
          onChange(editorText());
          readAnnotationText();
        }
      };
      const editorRect = editor.getBoundingClientRect();
      const anchorRect = node.getBoundingClientRect();
      onHoverContext(target, { x: Math.min(anchorRect.right, editorRect.right - 36), y: Math.max(editorRect.top + 8, anchorRect.top - 8) });
    }

    const lines = value.split("\n");
    const syllableCounts = showSyllables && syllableCounterReady && window.syllableCount
      ? lines.map((line) => {
          try { return window.syllableCount(line); }
          catch (error) { return "—"; }
        })
      : [];

    return h("div", { className: "text-editor-wrap" },
      h("textarea", {
        ref: editorRef,
        className: "text-editor",
        contentEditable: "plaintext-only",
        suppressContentEditableWarning: true,
        role: "textbox",
        "aria-label": "Write your fiction",
        "aria-multiline": "true",
        "data-placeholder": "...",
        style: { paddingRight: showSyllables ? "54px" : "0" },
        onInput: handleInput,
        onKeyDown: handleKeyDown,
        onScroll: (event) => setEditorScrollTop(event.currentTarget.scrollTop),
        onMouseUp: readSelection,
        onTouchEnd: readSelection,
        onKeyUp: readSelection,
        onMouseMove: handleMouseMove,
        onMouseOver: handleMouseMove,
        spellCheck: true
      }),
      showSyllables && h("aside", { className: "syllable-gutter", "aria-label": "Syllable count per line", style: { transform: "translateY(" + (-editorScrollTop) + "px)" } },
        syllableCounts.map((count, index) => h("span", { className: "syllable-line-count", key: index, title: "Line " + (index + 1) }, count))
      )
    );
  }

  window.Text = Text;
})();
