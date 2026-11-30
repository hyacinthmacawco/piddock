(function () {
  const h = React.createElement;

  function Text({ value, onChange, activeTab, annotationStyles, onSelectionChange, onHoverContext, onAnnotatedTextChange }) {
    const editorRef = React.useRef(null);
    const styleById = new Map(annotationStyles.map((item) => [item.id, item]));
    const activeType = activeTab === "Intertext" ? "allusion" : activeTab === "Hypertext" ? "fictionalization" : activeTab === "Metatext" ? "narrative" : null;

    function editorText() {
      const editor = editorRef.current;
      return editor ? editor.innerText.replace(/\r/g, "") : "";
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
        node.style.backgroundColor = annotation.type === activeType ? annotation.color : "transparent";
        node.dataset.highlightActive = annotation.type === activeType ? "true" : "false";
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
          wrapper.style.backgroundColor = annotation.type === activeType ? annotation.color : "transparent";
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
          wrapper.style.backgroundColor = annotation.type === activeType ? annotation.color : "transparent";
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
      onHoverContext(target, { x: event.clientX, y: rect.bottom });
    }

    return h("div", { className: "text-editor-wrap" },
      h("div", {
        ref: editorRef,
        className: "text-editor",
        contentEditable: true,
        suppressContentEditableWarning: true,
        role: "textbox",
        "aria-label": "Write your fiction",
        "aria-multiline": "true",
        "data-placeholder": "...",
        onInput: handleInput,
        onMouseUp: readSelection,
        onTouchEnd: readSelection,
        onKeyUp: readSelection,
        onMouseMove: handleMouseMove,
        spellCheck: true
      })
    );
  }

  window.Text = Text;
})();