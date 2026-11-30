(function () {
  const h = React.createElement;

  function App() {
    const [text, setText] = React.useState("");
    const [transtextOpen, setTranstextOpen] = React.useState(false);
    const [activeSidebarTab, setActiveSidebarTab] = React.useState("Intertext");
    const [fictionalizations, setFictionalizations] = React.useState([]);
    const [highlights, setHighlights] = React.useState([]);
    const [allusions, setAllusions] = React.useState([]);
    const [allusionColor, setAllusionColor] = React.useState("#d9e8ff");
    const [narrativeParts, setNarrativeParts] = React.useState([]);
    const [narrativeHighlights, setNarrativeHighlights] = React.useState([]);
    const [paratext, setParatext] = React.useState({ title: "", preface: "", reviews: [] });
    const [architext, setArchitext] = React.useState({
      genres: "",
      literatureTypes: "",
      poeticForm: "",
      wordCounts: [
        { id: "flash-fiction", type: "Flash Fiction", words: 500 },
        { id: "short-story", type: "Short Story", words: 5000 },
        { id: "novelette", type: "Novelette", words: 17500 },
        { id: "novella", type: "Novella", words: 40000 },
        { id: "novel", type: "Novel", words: 80000 },
        { id: "epic", type: "Epic", words: 120000 }
      ]
    });
    const [targetWordCount, setTargetWordCount] = React.useState("");
    const [selection, setSelection] = React.useState(null);
    const [hoverContext, setHoverContext] = React.useState(null);
    const [menuMode, setMenuMode] = React.useState("hidden");
    const [menuPosition, setMenuPosition] = React.useState(null);
    const nextId = React.useRef(1);

    function addNarrativePart() {
      setNarrativeParts((items) => items.concat({
        id: "narrative-part-" + nextId.current++,
        description: "",
        color: "#d9ead3"
      }));
    }

    function addFictionalization() {
      const id = "fictionalization-" + nextId.current++;
      setFictionalizations((items) => items.concat({ id, fictionalization: "", fictionalized: "", color: "#fff2a8" }));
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

    function handleHover(nextHover, position) {
      if (selection || menuMode === "full") return;
      if (nextHover && position) {
        setHoverContext(nextHover);
        setMenuPosition({ x: position.x, y: position.y + 40 });
        setMenuMode("compact");
      } else {
        setHoverContext(null);
        setMenuMode("hidden");
      }
    }

    function addAllusion() {
      if (!selection || !selection.apply) return;
      const id = "allusion-" + nextId.current++;
      selection.apply({ id, type: "allusion", color: allusionColor });
      setAllusions((items) => items.concat({ id, selectedText: selection.selectedText, reference: "" }));
      setSelection(null);
      setHoverContext(null);
      setMenuMode("hidden");
    }

    function applyFictionalization(id) {
      const target = selection || hoverContext;
      const item = fictionalizations.find((entry) => entry.id === id);
      if (!target || !item || !target.apply) return;
      const annotationId = "fictionalized-text-" + nextId.current++;
      target.apply({ id: annotationId, type: "fictionalization", color: item.color });
      setHighlights((items) => items.concat({ id: annotationId, fictionalizationId: id }));
      setSelection(null);
      setHoverContext(null);
      setMenuMode("hidden");
    }

    function applyNarrativePart(id) {
      if (!selection || !selection.apply) return;
      const part = narrativeParts.find((item) => item.id === id);
      if (!part) return;
      const annotationId = "narrative-" + nextId.current++;
      selection.apply({ id: annotationId, type: "narrative", color: part.color, partId: id });
      setNarrativeHighlights((items) => items.concat({ id: annotationId, partId: id }));
      setSelection(null);
      setHoverContext(null);
      setMenuMode("hidden");
    }

    function clearContext() {
      const target = selection || hoverContext;
      if (target && target.clear) target.clear();
      setSelection(null);
      setHoverContext(null);
      setMenuMode("hidden");
    }

    function updateAnnotatedText(textById) {
      setAllusions((items) => items.map((item) => textById[item.id] !== undefined ? { ...item, selectedText: textById[item.id] } : item));
    }

    const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;
    const annotationStyles = [
      ...allusions.map((item) => ({ id: item.id, type: "allusion", color: allusionColor })),
      ...highlights.map((item) => {
        const fictionalization = fictionalizations.find((entry) => entry.id === item.fictionalizationId);
        return { id: item.id, type: "fictionalization", color: fictionalization ? fictionalization.color : "#fff2a8" };
      }),
      ...narrativeHighlights.map((highlight) => {
        const part = narrativeParts.find((item) => item.id === highlight.partId);
        return { id: highlight.id, type: "narrative", color: part ? part.color : "transparent" };
      })
    ];

    return h(React.Fragment, null,
      h("main", { className: "workspace" },
        h(Text, {
          value: text,
          onChange: setText,
          activeTab: activeSidebarTab,
          annotationStyles,
          onSelectionChange: handleSelection,
          onHoverContext: handleHover,
          onAnnotatedTextChange: updateAnnotatedText
        })
      ),
      h(ToggleTranstext, { isOpen: transtextOpen, onClick: () => setTranstextOpen((open) => !open) }),
      h(Transtext, {
        isOpen: transtextOpen,
        activeTab: activeSidebarTab,
        onActiveTabChange: setActiveSidebarTab,
        fictionalizations, onFictionalizationsChange: setFictionalizations, onAddFictionalization: addFictionalization,
        allusions, onAllusionsChange: setAllusions, allusionColor, onAllusionColorChange: setAllusionColor,
        paratext, onParatextChange: setParatext,
        architext, onArchitextChange: setArchitext,
        narrativeParts, onNarrativePartsChange: setNarrativeParts, onAddNarrativePart: addNarrativePart,
        wordCount, targetWordCount, onTargetWordCountChange: setTargetWordCount
      }),
      h(ContextMenu, {
        selection, hoverContext, mode: menuMode, position: menuPosition, fictionalizations,
        sidebarActiveTab: activeSidebarTab,
        paratext, onParatextChange: setParatext, architext, onArchitextChange: setArchitext,
        narrativeParts, onApplyNarrativePart: applyNarrativePart,
        onExpand: () => setMenuMode("full"), onApply: applyFictionalization,
        onAddAllusion: addAllusion, onClear: clearContext
      })
    );
  }

  const root = ReactDOM.createRoot(document.getElementById("root"));
  root.render(h(App));
})();