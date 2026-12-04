(function () {
  const h = React.createElement;

  function Text({ value, onChange, activeTab, sidebarOpen, annotationStyles, poeticForm = [], onSelectionChange, onHoverContext, annotations = [], onAnnotationsChange = () => {}, onAnnotatedTextChange = () => {} }) {
    const editorRef = React.useRef(null);
    const mirrorRef = React.useRef(null);
    const touchActive = React.useRef(false);
    const previousValue = React.useRef(value);
    const [syllableCounterReady, setSyllableCounterReady] = React.useState(!!window.syllableCount);
    const [editorScrollTop, setEditorScrollTop] = React.useState(0);

    const styleById = new Map(annotationStyles.map((item) => [item.id, item]));
    const activeTypes = activeTab === "Intertext" ? ["allusion"] : activeTab === "Hypertext" ? ["fictionalization", "serialization"] : activeTab === "Metatext" ? ["narrative"] : activeTab === "Paratext" ? ["paratext-title", "paratext-preface", "paratext-review", "chapter", "prompt"] : activeTab === "Architext" ? ["genre"] : [];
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

    React.useEffect(() => {
      const editor = editorRef.current;
      if (!editor) return;
      if (editor.value !== value) editor.value = value;
      previousValue.current = value;
      syncScroll();
    }, [value]);

    React.useEffect(() => {
      function dismissOutside(event) {
        const target = event.target;
        if (editorRef.current && editorRef.current.contains(target)) return;
        if (target.closest && target.closest(".transtext-menu, .transtext-tooltip")) return;
        onSelectionChange(null);
        onHoverContext(null, null);
      }

      function dismissWithEscape(event) {
        if (event.key !== "Escape") return;
        onSelectionChange(null);
        onHoverContext(null, null);
      }

      document.addEventListener("pointerdown", dismissOutside);
      document.addEventListener("keydown", dismissWithEscape);
      return () => {
        document.removeEventListener("pointerdown", dismissOutside);
        document.removeEventListener("keydown", dismissWithEscape);
      };
    }, [onSelectionChange, onHoverContext]);

    function syncScroll() {
      const editor = editorRef.current;
      const mirror = mirrorRef.current;
      if (!editor || !mirror) return;
      mirror.scrollTop = editor.scrollTop;
      mirror.scrollLeft = editor.scrollLeft;
    }

    function isActive(annotation) {
      return annotation.type === "extratext" || activeTypes.includes(annotation.type);
    }

    function renderMirrorText() {
      const editorValue = value || "";
      if (!editorValue) return null;
      const boundaries = new Set([0, editorValue.length]);
      annotations.forEach((item) => {
        if (item.start < item.end) {
          boundaries.add(Math.max(0, Math.min(editorValue.length, item.start)));
          boundaries.add(Math.max(0, Math.min(editorValue.length, item.end)));
        }
      });
      const points = Array.from(boundaries).sort((a, b) => a - b);
      const children = [];
      for (let i = 0; i < points.length - 1; i++) {
        const start = points[i];
        const end = points[i + 1];
        if (end <= start) continue;
        const matching = annotations
          .filter((item) => item.start <= start && item.end >= end)
          .filter((item) => {
            const style = styleById.get(item.id) || item.style || {};
            return isActive({ ...item, type: style.type || item.type });
          })
          .at(-1);
        const content = editorValue.slice(start, end);
        if (!matching) children.push(h("span", { key: start }, content));
        else {
          const style = styleById.get(matching.id) || matching.style || {};
          children.push(h("mark", {
            key: start,
            "data-annotation-id": matching.id,
            "data-highlight-active": "true",
            style: {
              backgroundColor: style.color || "transparent",
              color: textColorFor(style.color)
            }
          }, content));
        }
      }
      return children;
    }

    function textColorFor() { return "#000000"; }

    function rangeForOffsets(start, end) {
      const mirror = mirrorRef.current;
      if (!mirror) return null;
      const walker = document.createTreeWalker(mirror, NodeFilter.SHOW_TEXT);
      let node;
      let offset = 0;
      let startPoint = null;
      let endPoint = null;
      while ((node = walker.nextNode())) {
        const next = offset + node.nodeValue.length;
        if (!startPoint && start <= next) startPoint = { node, offset: Math.max(0, start - offset) };
        if (end <= next) {
          endPoint = { node, offset: Math.max(0, end - offset) };
          break;
        }
        offset = next;
      }
      if (!startPoint || !endPoint) return null;
      const range = document.createRange();
      range.setStart(startPoint.node, startPoint.offset);
      range.setEnd(endPoint.node, endPoint.offset);
      return range;
    }

    function positionForOffsets(start, end) {
      const range = rangeForOffsets(start, end);
      const editor = editorRef.current;
      if (!range || !editor) return null;
      const rects = range.getClientRects();
      const rect = rects.length ? rects[rects.length - 1] : range.getBoundingClientRect();
      const editorRect = editor.getBoundingClientRect();
      return { x: rect.left, y: rect.bottom, editorBottom: editorRect.bottom };
    }

    function makeTarget(start, end, annotationId) {
      const selectedText = (editorRef.current?.value || "").slice(start, end);
      return {
        selectedText,
        annotationId: annotationId || null,
        position: positionForOffsets(start, end),
        apply(annotation) {
          onAnnotationsChange((current) => current.concat({
            id: annotation.id,
            type: annotation.type,
            start,
            end,
            style: { id: annotation.id, type: annotation.type, color: annotation.color }
          }));
          const editor = editorRef.current;
          if (editor) editor.focus();
          onSelectionChange(null);
          onHoverContext(null, null);
        },
        clear(types) {
          const selectedTypes = new Set(types || []);
          onAnnotationsChange((current) => current.filter((item) => {
            const matchesTarget = annotationId
              ? (this.annotationIds || [annotationId]).includes(item.id)
              : !(item.start < end && item.end > start);
            return !matchesTarget || !selectedTypes.has(item.type);
          }));
          onSelectionChange(null);
          onHoverContext(null, null);
        }
      };
    }

    function readSelection() {
      const editor = editorRef.current;
      if (!editor) return;
      const start = editor.selectionStart;
      const end = editor.selectionEnd;
      if (start !== end) onSelectionChange(makeTarget(start, end));
      else onSelectionChange(null);
    }

    function handleInput(event) {
      const nextValue = event.currentTarget.value;
      const oldValue = previousValue.current;
      let prefix = 0;
      while (prefix < oldValue.length && prefix < nextValue.length && oldValue[prefix] === nextValue[prefix]) prefix++;
      let suffix = 0;
      while (suffix < oldValue.length - prefix && suffix < nextValue.length - prefix &&
        oldValue[oldValue.length - 1 - suffix] === nextValue[nextValue.length - 1 - suffix]) suffix++;
      const oldEnd = oldValue.length - suffix;
      const newEnd = nextValue.length - suffix;
      const delta = newEnd - oldEnd;
      const nextAnnotations = annotations.map((item) => {
        if (item.end <= prefix) return item;
        if (item.start >= oldEnd) return { ...item, start: item.start + delta, end: item.end + delta };
        if (item.start >= prefix && item.end <= oldEnd) return { ...item, end: item.start };
        return {
          ...item,
          start: item.start < prefix ? item.start : prefix,
          end: item.end > oldEnd ? item.end + delta : prefix
        };
      }).filter((item) => item.end > item.start);
      onAnnotationsChange(() => nextAnnotations);
      if (onAnnotatedTextChange) {
        const updatedText = {};
        nextAnnotations.forEach(item => { updatedText[item.id] = nextValue.slice(item.start, item.end); });
        annotations.forEach(item => { if (updatedText[item.id] === undefined) updatedText[item.id] = ""; });
        onAnnotatedTextChange(updatedText);
      }
      previousValue.current = nextValue;
      onChange(nextValue.replace(/\r\n?/g, "\n"));
      readSelection();
    }

    function handlePointerMove(event) {
      const editor = editorRef.current;
      if (!editor || editor.selectionStart !== editor.selectionEnd) return;

      const matchingAnnotations = annotations.filter((item) => {
        const style = styleById.get(item.id) || item.style;
        if (!style) return false;
        const range = rangeForOffsets(item.start, item.end);
        return range && Array.from(range.getClientRects()).some((rect) =>
          event.clientX >= rect.left && event.clientX <= rect.right &&
          event.clientY >= rect.top && event.clientY <= rect.bottom
        );
      });

      if (!matchingAnnotations.length) {
        onHoverContext(null, null);
        return;
      }

      const annotation = matchingAnnotations[0];
      const target = makeTarget(annotation.start, annotation.end, annotation.id);
      target.annotationIds = matchingAnnotations.map(item => item.id);
      const mobile = event.pointerType === "touch" || window.matchMedia("(max-width: 700px)").matches;
      onHoverContext(target, {
        x: Math.max(8, Math.min(event.clientX, window.innerWidth - 36)),
        y: Math.max(8, Math.min(event.clientY + (mobile ? 42 : 12), window.innerHeight - 36))
      });
    }

    const lines = value.split("\n");
    const syllableCounts = showSyllables && syllableCounterReady && window.syllableCount
      ? lines.map((line, index) => {
          if (!line.trim()) return "";
          try {
            const count = window.syllableCount(line);
            const targetValue = poeticForm[index] && poeticForm[index].syllables;
            const target = targetValue === "" || targetValue == null ? NaN : Number(targetValue);
            return Number.isFinite(target) && target > 0 ? count + " / " + target : count;
          }
          catch (error) { return "—"; }
        })
      : [];

    return h("div", { className: "text-editor-wrap" },
      h("div", {
        ref: mirrorRef,
        className: "text-highlight-layer",
        "aria-hidden": "true",
        style: { paddingRight: showSyllables ? "54px" : "0" }
      }, h("div", {
        className: "text-highlight-content",
        style: { transform: "translateY(" + (-editorScrollTop) + "px)" }
      }, renderMirrorText())),
      h("textarea", {
        ref: editorRef,
        className: "text-editor",
        value,
        role: "textbox",
        "aria-label": "Write your fiction",
        "aria-multiline": "true",
        placeholder: "...",
        style: { paddingRight: showSyllables ? "54px" : "0" },
        onChange: handleInput,
        onScroll: (event) => {
          setEditorScrollTop(event.currentTarget.scrollTop);
          syncScroll();
        },
        onMouseUp: () => { if (!touchActive.current) readSelection(); },
        onKeyUp: event => { if (event.key !== "Escape") readSelection(); },
        onMouseMove: handlePointerMove,
        onMouseLeave: event => {
          const next = event.relatedTarget;
          if (next && next.closest && next.closest(".transtext-menu, .transtext-tooltip")) return;
          onHoverContext(null, null);
        },
        onTouchStart: event => {
          touchActive.current = true;
          const touch = event.touches[0];
          if (touch) handlePointerMove({ clientX: touch.clientX, clientY: touch.clientY });
        },
        onTouchMove: event => {
          const touch = event.touches[0];
          if (touch) handlePointerMove({ clientX: touch.clientX, clientY: touch.clientY });
        },
        onTouchEnd: () => {
          const editor = editorRef.current;
          if (editor && editor.selectionStart !== editor.selectionEnd) readSelection();
          setTimeout(() => { touchActive.current = false; }, 800);
        },
        spellCheck: true
      }),
      showSyllables && h("aside", {
        className: "syllable-gutter",
        "aria-label": "Syllable count per line",
        style: {
          transform: "translateY(" + (-editorScrollTop) + "px)",
          right: sidebarOpen && window.innerWidth > 700 ? "calc(50vw - 9vw)" : "0",
          display: sidebarOpen && window.innerWidth <= 700 ? "none" : "flex",
          color: "#000000"
        }
      }, syllableCounts.map((count, index) => h("span", {
        className: "syllable-line-count",
        key: index,
        title: "Line " + (index + 1)
      }, count)))
    );
  }

  window.Text = Text;
})();
