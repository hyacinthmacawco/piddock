(function () {
  const h = React.createElement;

  function App() {
    const [text, setText] = React.useState("");
    const [transtextOpen, setTranstextOpen] = React.useState(false);
    const [fictionalizations, setFictionalizations] = React.useState([]);
    const [highlights, setHighlights] = React.useState([]);
    const [selection, setSelection] = React.useState(null);
    const [hoverContext, setHoverContext] = React.useState(null);
    const [menuMode, setMenuMode] = React.useState("hidden");
    const [menuPosition, setMenuPosition] = React.useState(null);
    const nextId = React.useRef(1);

    function addFictionalization() {
      const id = "fictionalization-" + nextId.current++;
      setFictionalizations((items) => items.concat({ id, fictionalization: "", fictionalized: "", color: "#fff2a8" }));
    }

    function updateText(nextText) {
      let prefix = 0;
      while (prefix < text.length && prefix < nextText.length && text[prefix] === nextText[prefix]) prefix++;
      let suffix = 0;
      while (suffix < text.length - prefix && suffix < nextText.length - prefix && text[text.length - 1 - suffix] === nextText[nextText.length - 1 - suffix]) suffix++;
      const oldEnd = text.length - suffix;
      const insertedLength = nextText.length - prefix - suffix;
      const delta = nextText.length - text.length;

      setHighlights((items) => items.map((item) => {
        function mapStart(position) {
          if (position < prefix) return position;
          if (position > oldEnd || (oldEnd === prefix && position === prefix)) return position + delta;
          if (position === oldEnd && oldEnd > prefix) return position + delta;
          return prefix;
        }
        function mapEnd(position) {
          if (position <= prefix) return position;
          if (position >= oldEnd) return position + delta;
          return prefix + insertedLength;
        }
        return { ...item, start: mapStart(item.start), end: mapEnd(item.end) };
      }).filter((item) => item.end > item.start && item.start < nextText.length));
      setText(nextText);
    }

    function handleSelection(nextSelection) {
      setSelection(nextSelection);
      setHoverContext(null);
      if (nextSelection) {
        setMenuPosition(nextSelection.position);
        setMenuMode("full");
      } else {
        setMenuMode("hidden");
      }
    }

    function handleHover(offset, position) {
      if (selection || menuMode === "full") return;
      const matching = offset === null ? null : highlights.find((item) => offset >= item.start && offset < item.end);
      if (matching && position) {
        setHoverContext({ start: matching.start, end: matching.end, fictionalizationId: matching.fictionalizationId });
        setMenuPosition({ x: position.x, y: position.y + 40 });
        setMenuMode("compact");
      } else {
        setHoverContext(null);
        setMenuMode("hidden");
      }
    }

    function applyFictionalization(id) {
      const target = selection || hoverContext;
      if (!target) return;
      setHighlights((items) => items.filter((item) => item.end <= target.start || item.start >= target.end).concat({
        id: "highlight-" + Date.now() + "-" + nextId.current++,
        start: target.start,
        end: target.end,
        fictionalizationId: id
      }));
      setSelection(null);
      setHoverContext(null);
      setMenuMode("hidden");
    }

    function clearContext() {
      const target = selection || hoverContext;
      if (!target) return;
      setHighlights((items) => items.filter((item) => item.end <= target.start || item.start >= target.end));
      setSelection(null);
      setHoverContext(null);
      setMenuMode("hidden");
    }

    return h(React.Fragment, null,
      h("main", { className: "workspace" },
        h(Text, {
          value: text, onChange: updateText, highlights, fictionalizations,
          onSelectionChange: handleSelection, onHoverContext: handleHover
        })
      ),
      h(ToggleTranstext, { isOpen: transtextOpen, onClick: () => setTranstextOpen((open) => !open) }),
      h(Transtext, {
        isOpen: transtextOpen, fictionalizations,
        onFictionalizationsChange: setFictionalizations,
        onAddFictionalization: addFictionalization
      }),
      h(ContextMenu, {
        selection, hoverContext, mode: menuMode, position: menuPosition, fictionalizations,
        onExpand: () => setMenuMode("full"), onApply: applyFictionalization, onClear: clearContext
      })
    );
  }

  const root = ReactDOM.createRoot(document.getElementById("root"));
  root.render(h(App));
})();