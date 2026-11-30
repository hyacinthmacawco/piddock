(function () {
  const h = React.createElement;

  function randomHighlightColor() {
    const channel = () => Math.floor(75 + Math.random() * 170).toString(16).padStart(2, "0");
    return "#" + channel() + channel() + channel();
  }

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
    const [paratext, setParatext] = React.useState({
      title: "",
      titleColor: "#fce5cd",
      preface: "",
      prefaceColor: "#d9ead3",
      reviews: []
    });
    const [architext, setArchitext] = React.useState({
      genres: [{ id: "genre-default", name: "", color: randomHighlightColor() }],
      selectedLengthCategory: "short-story",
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
    const [annotations, setAnnotations] = React.useState([]);
    const [selection, setSelection] = React.useState(null);
    const [hoverContext, setHoverContext] = React.useState(null);
    const [menuMode, setMenuMode] = React.useState("hidden");
    const [menuPosition, setMenuPosition] = React.useState(null);
    const [tooltipPosition, setTooltipPosition] = React.useState(null);
    const [annotationRecords, setAnnotationRecords] = React.useState([]);
    const nextId = React.useRef(1);

    function addNarrativePart() {
      setNarrativeParts(items => items.concat({
        id: "narrative-part-" + nextId.current++,
        description: "",
        color: randomHighlightColor()
      }));
    }

    function addFictionalization() {
      const id = "fictionalization-" + nextId.current++;
      setFictionalizations(items => items.concat({
        id,
        fictionalization: "",
        fictionalized: "",
        description: "",
        color: randomHighlightColor()
      }));
    }

    function placeMenu(x, y) {
      const width = Math.min(380, window.innerWidth - 32);
      return {
        x: Math.max(12, Math.min(x + 12, window.innerWidth - width - 12)),
        y: Math.max(12, Math.min(y + 12, window.innerHeight - 220))
      };
    }

    function placeTooltip(x, y) {
      return {
        x: Math.max(8, Math.min(x + 10, window.innerWidth - 36)),
        y: Math.max(8, Math.min(y + 10, window.innerHeight - 36))
      };
    }

    function handleSelection(nextSelection) {
      setSelection(nextSelection);
      setHoverContext(null);
      if (nextSelection) {
        const position = nextSelection.position || {
          x: window.innerWidth / 2,
          y: window.innerHeight / 2
        };
        setMenuPosition(placeMenu(position.x, position.y));
        setMenuMode("full");
      } else {
        setMenuMode("hidden");
      }
    }

    function handleHover(target, position) {
      if (!target) {
        setHoverContext(null);
        if (!selection) setMenuMode("hidden");
        return;
      }
      setHoverContext(target);
      setSelection(null);
      if (position) {
        setMenuPosition(placeMenu(position.x, position.y));
        setTooltipPosition(placeTooltip(position.x, position.y));
        setMenuMode("tooltip");
      } else {
        setMenuMode("hidden");
      }
    }

    function applyAnnotation(type, entityId, color) {
      const target = selection || hoverContext;
      if (!target || !target.apply) return;
      if (type === "allusion") {
        color = randomHighlightColor();
        setAllusionColor(color);
      }
      const id = "annotation-" + nextId.current++;
      target.apply({ id, type, color, entityId });
      setAnnotationRecords(items => items.concat({ id, type, entityId }));
      if (type === "allusion") {
        setAllusions(items => items.concat({
          id,
          selectedText: target.selectedText,
          reference: "",
          description: "",
          hypotextName: "",
          hypotextUrl: "",
          color
        }));
      }
      if (type === "fictionalization") {
        setHighlights(items => items.concat({ id, fictionalizationId: entityId }));
      }
      if (type === "narrative") {
        setNarrativeHighlights(items => items.concat({ id, partId: entityId }));
      }
      setSelection(null);
      setHoverContext(null);
      setMenuMode("hidden");
    }

    function applyFictionalization(id) {
      const item = fictionalizations.find(entry => entry.id === id);
      if (item) applyAnnotation("fictionalization", id, item.color);
    }

    function applyNarrativePart(id) {
      const item = narrativeParts.find(entry => entry.id === id);
      if (item) applyAnnotation("narrative", id, item.color);
    }

    function applyParatext(field) {
      const color = field === "title" ? paratext.titleColor : paratext.prefaceColor;
      applyAnnotation("paratext-" + field, field, color);
    }

    function applyReview(id) {
      const review = paratext.reviews.find(item => item.id === id);
      if (review) applyAnnotation("paratext-review", id, review.color);
    }

    function updateAllusionColor(color) {
      setAllusionColor(color);
      setAllusions(items => items.map(item => ({ ...item, color })));
    }

    function applyGenre(id) {
      const genre = architext.genres.find(item => item.id === id);
      if (genre) applyAnnotation("genre", id, genre.color);
    }

    function clearContext() {
      const target = selection || hoverContext;
      if (target && target.clear) target.clear();
      setSelection(null);
      setHoverContext(null);
      setMenuMode("hidden");
    }

    function updateAnnotatedText(values) {
      setAllusions(items => items.map(item =>
        values[item.id] !== undefined
          ? { ...item, selectedText: values[item.id] }
          : item
      ));
    }

    function projectData() {
      return { text, annotations, fictionalizations, highlights, allusions, allusionColor, narrativeParts, narrativeHighlights, paratext, architext, annotationRecords };
    }

    function restoreProject(data) {
      setText(data.text);
      setAnnotations(data.annotations);
      setFictionalizations(data.fictionalizations);
      setHighlights(data.highlights);
      setAllusions(data.allusions);
      setAllusionColor(data.allusionColor);
      setNarrativeParts(data.narrativeParts);
      setNarrativeHighlights(data.narrativeHighlights);
      setParatext(data.paratext);
      setArchitext(data.architext);
      setAnnotationRecords(data.annotationRecords);
      nextId.current = Date.now();
      setSelection(null);
      setHoverContext(null);
      setMenuMode("hidden");
    }

    const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;
    const annotationStyles = [
      ...allusions.map(item => ({
        id: item.id,
        type: "allusion",
        color: item.color || allusionColor
      })),
      ...highlights.map(item => {
        const fictionalization = fictionalizations.find(entry => entry.id === item.fictionalizationId);
        return {
          id: item.id,
          type: "fictionalization",
          color: fictionalization ? fictionalization.color : "#fff2a8"
        };
      }),
      ...narrativeHighlights.map(item => {
        const part = narrativeParts.find(entry => entry.id === item.partId);
        return {
          id: item.id,
          type: "narrative",
          color: part ? part.color : "transparent"
        };
      }),
      ...annotationRecords
        .filter(item => item.type.startsWith("paratext-"))
        .map(item => ({
          id: item.id,
          type: item.type,
          color: item.type === "paratext-title"
            ? paratext.titleColor
            : item.type === "paratext-preface"
              ? paratext.prefaceColor
              : (paratext.reviews.find(review => review.id === item.entityId) || {}).color || "#dddddd"
        })),
      ...annotationRecords
        .filter(item => item.type === "genre")
        .map(item => {
          const genre = architext.genres.find(entry => entry.id === item.entityId);
          return {
            id: item.id,
            type: "genre",
            color: genre ? genre.color : "transparent"
          };
        })
    ];

    return h(
      React.Fragment,
      null,
      h("div", { className: "project-actions", "aria-label": "Project files" },
        h(Save, { data: projectData() }),
        h(Open, { onOpen: restoreProject }),
        h(Export, { data: projectData() })
      ),
      h("main", { className: "workspace" },
        h(Text, {
          value: text,
          onChange: setText,
          activeTab: activeSidebarTab,
          sidebarOpen: transtextOpen,
          annotationStyles,
          onSelectionChange: handleSelection,
          onHoverContext: handleHover,
          annotations,
          onAnnotationsChange: setAnnotations,
          onAnnotatedTextChange: updateAnnotatedText
        })
      ),
      h(ToggleTranstext, {
        isOpen: transtextOpen,
        onClick: () => setTranstextOpen(open => !open)
      }),
      h(Transtext, {
        isOpen: transtextOpen,
        activeTab: activeSidebarTab,
        onActiveTabChange: setActiveSidebarTab,
        fictionalizations,
        onFictionalizationsChange: setFictionalizations,
        onAddFictionalization: addFictionalization,
        allusions,
        onAllusionsChange: setAllusions,
        allusionColor,
        onAllusionColorChange: updateAllusionColor,
        paratext,
        onParatextChange: setParatext,
        architext,
        onArchitextChange: setArchitext,
        wordCount,
        narrativeParts,
        onNarrativePartsChange: setNarrativeParts,
        onAddNarrativePart: addNarrativePart,
      }),
      h(TranstextTooltip, {
        position: tooltipPosition,
        visible: menuMode === "tooltip" && !!hoverContext,
        onClick: () => {
          if (tooltipPosition) setMenuPosition(placeMenu(tooltipPosition.x, tooltipPosition.y));
          setMenuMode("full");
        },
        onDismiss: () => handleHover(null, null)
      }),
      h(TranstextMenu, {
        selection,
        hoverContext,
        mode: menuMode,
        position: menuPosition,
        fictionalizations,
        sidebarActiveTab: activeSidebarTab,
        paratext,
        architext,
        narrativeParts,
        onApplyParatext: applyParatext,
        onApplyReview: applyReview,
        onApplyGenre: applyGenre,
        onApplyNarrativePart: applyNarrativePart,
        onExpand: () => setMenuMode("full"),
        onApply: applyFictionalization,
        onAddAllusion: () => applyAnnotation("allusion", null, allusionColor),
        onClear: clearContext
      })
    );
  }

  const rootElement = document.getElementById("root");
  const root = ReactDOM.createRoot(rootElement);
  root.render(h(App));
})();
