(function () {
  const h = React.createElement;

  function randomHighlightColor() {
    const channel = () => Math.floor(75 + Math.random() * 170).toString(16).padStart(2, "0");
    return "#" + channel() + channel() + channel();
  }

  function emptyProjectData(title) {
    return {
      text: "", annotations: [], fictionalizations: [], highlights: [], allusions: [], allusionColor: "#d9e8ff",
      narrativeParts: [], narrativeHighlights: [],
      paratext: { title: title || "Untitled", titleColor: "#fce5cd", preface: "", prefaceColor: "#d9ead3", reviews: [] },
      architext: { genres: [{ id: "genre-default", name: "", color: randomHighlightColor() }], selectedLengthCategory: "short-story", poeticForm: [], wordCounts: [
        { id: "flash-fiction", type: "Flash Fiction", words: 500 }, { id: "short-story", type: "Short Story", words: 5000 },
        { id: "novelette", type: "Novelette", words: 17500 }, { id: "novella", type: "Novella", words: 40000 },
        { id: "novel", type: "Novel", words: 80000 }, { id: "epic", type: "Epic", words: 120000 }
      ]},
      annotationRecords: [], serializationParts: [], selectedSerializationId: null, chapters: [], selectedChapterId: null,
      prompt: "", promptColor: "#d9e8ff", activeSidebarTab: "Intertext"
    };
  }

  function App() {
    const [initialProject] = React.useState(() => {
      try {
        const saved = JSON.parse(localStorage.getItem("piddock-project"));
        return saved && saved.format === "piddock" && saved.version === 1 ? saved.data : null;
      } catch (error) { return null; }
    });
    const libraryInitial = React.useMemo(() => {
      let items = [];
      try { items = JSON.parse(localStorage.getItem("piddock-text-library") || "[]"); } catch (error) {}
      if (Array.isArray(items) && items.length) return items;
      const starter = initialProject ? {
        ...initialProject,
        paratext: { ...(initialProject.paratext || {}), title: initialProject.paratext?.title || "Untitled" }
      } : emptyProjectData("Untitled");
      if (Array.isArray(initialProject?.textLibrary) && initialProject.textLibrary.length) return initialProject.textLibrary;
      return [{ id: "text-" + Date.now(), title: starter.paratext.title || "Untitled", color: randomHighlightColor(), data: starter }];
    }, []);
    const [textLibrary, setTextLibrary] = React.useState(libraryInitial);
    const [currentTextId, setCurrentTextId] = React.useState(() => {
      const stored = localStorage.getItem("piddock-current-text-id");
      return libraryInitial.some(item => item.id === stored) ? stored : libraryInitial[0].id;
    });
    const projectOnLoad = (libraryInitial.find(item => item.id === currentTextId) || libraryInitial[0]).data || initialProject || emptyProjectData("Untitled");
    const [text, setText] = React.useState(projectOnLoad?.text || "");
    const [contextOpen, setContextOpen] = React.useState(false);
    const [abtextOpen, setAbtextOpen] = React.useState(false);
    const [activeContextTab, setActiveContextTab] = React.useState("Extratext");
    const [lastOpenedSidebar, setLastOpenedSidebar] = React.useState("abtext");
    const [serializationParts, setSerializationParts] = React.useState(projectOnLoad?.serializationParts ?? []);
    const [selectedSerializationId, setSelectedSerializationId] = React.useState(projectOnLoad?.selectedSerializationId ?? null);
    const [chapters, setChapters] = React.useState(projectOnLoad?.chapters ?? []);
    const [selectedChapterId, setSelectedChapterId] = React.useState(projectOnLoad?.selectedChapterId ?? null);
    const [prompt, setPrompt] = React.useState(projectOnLoad?.prompt ?? "");
    const [promptColor, setPromptColor] = React.useState(projectOnLoad?.promptColor || "#d9e8ff");
    const [activeSidebarTab, setActiveSidebarTab] = React.useState(projectOnLoad?.activeSidebarTab || "Intertext");
    const [fictionalizations, setFictionalizations] = React.useState(projectOnLoad?.fictionalizations ?? []);
    const [highlights, setHighlights] = React.useState(projectOnLoad?.highlights ?? []);
    const [allusions, setAllusions] = React.useState(projectOnLoad?.allusions ?? []);
    const [allusionColor, setAllusionColor] = React.useState(projectOnLoad?.allusionColor || "#d9e8ff");
    const [narrativeParts, setNarrativeParts] = React.useState(projectOnLoad?.narrativeParts ?? []);
    const [narrativeHighlights, setNarrativeHighlights] = React.useState(projectOnLoad?.narrativeHighlights ?? []);
    const [paratext, setParatext] = React.useState(projectOnLoad?.paratext || {
      title: "",
      titleColor: "#fce5cd",
      preface: "",
      prefaceColor: "#d9ead3",
      reviews: []
    });
    const [architext, setArchitext] = React.useState(() => {
      const saved = projectOnLoad?.architext || {
      genres: [{ id: "genre-default", name: "", color: randomHighlightColor() }],
      selectedLengthCategory: "short-story",
      poeticForm: [],
      wordCounts: [
        { id: "flash-fiction", type: "Flash Fiction", words: 500 },
        { id: "short-story", type: "Short Story", words: 5000 },
        { id: "novelette", type: "Novelette", words: 17500 },
        { id: "novella", type: "Novella", words: 40000 },
        { id: "novel", type: "Novel", words: 80000 },
        { id: "epic", type: "Epic", words: 120000 }
      ]
      };
      return { ...saved, poeticForm: Array.isArray(saved.poeticForm) ? saved.poeticForm : [] };
    });
    const [annotations, setAnnotations] = React.useState(projectOnLoad?.annotations ?? []);
    const [selection, setSelection] = React.useState(null);
    const [hoverContext, setHoverContext] = React.useState(null);
    const [highlightedTranstext, setHighlightedTranstext] = React.useState(null);
    const [menuMode, setMenuMode] = React.useState("hidden");
    const [menuPosition, setMenuPosition] = React.useState(null);
    const [tooltipPosition, setTooltipPosition] = React.useState(null);
    const [annotationRecords, setAnnotationRecords] = React.useState(projectOnLoad?.annotationRecords ?? []);
    const [, setHistoryVersion] = React.useState(0);
    const nextId = React.useRef(1);
    const history = React.useRef(null);
    const pendingHistorySnapshot = React.useRef(null);

    function addSerializationPart() {
      const id = "serialization-part-" + nextId.current++;
      setSerializationParts(items => items.concat({ id, name: "Untitled part", text: "", color: randomHighlightColor() }));
      setSelectedSerializationId(id); setSelectedChapterId(null); setText("");
    }
    function addChapter() {
      const id = "chapter-" + nextId.current++;
      setChapters(items => items.concat({ id, name: "Untitled chapter", text: "", color: randomHighlightColor() }));
      setSelectedChapterId(id); setSelectedSerializationId(null); setText("");
    }
    function selectSerializationPart(id) {
      setSerializationParts(items => items.map(item => item.id === selectedSerializationId ? { ...item, text } : item));
      const item = serializationParts.find(entry => entry.id === id);
      if (item) { setText(item.text || ""); setSelectedSerializationId(id); setSelectedChapterId(null); }
    }
    function selectChapter(id) {
      setChapters(items => items.map(item => item.id === selectedChapterId ? { ...item, text } : item));
      const item = chapters.find(entry => entry.id === id);
      if (item) { setText(item.text || ""); setSelectedChapterId(id); setSelectedSerializationId(null); }
    }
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
      if (contextOpen) { setHighlightedTranstext([]); setMenuMode("hidden"); return; }
      if (nextSelection) {
        const matchingAnnotations = annotations.filter(item =>
          item.start < nextSelection.end && item.end > nextSelection.start
        );
        const matchingIds = new Set(matchingAnnotations.map(item => item.id));
        setHighlightedTranstext(annotationRecords.filter(record => matchingIds.has(record.id)).map(record => ({
          ...record,
          annotationId: record.id
        })));
      } else {
        setHighlightedTranstext([]);
      }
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
      if (contextOpen) { setHoverContext(null); setHighlightedTranstext([]); setMenuMode("hidden"); return; }
      if (!target) {
        setHoverContext(null);
        setHighlightedTranstext([]);
        setMenuMode("hidden");
        return;
      }
      const ids = target.annotationIds || [target.annotationId];
      const records = annotationRecords.filter(item => ids.includes(item.id));
      const tabsByType = {
        allusion: "Intertext",
        extratext: "Extratext",
        fictionalization: "Hypertext",
        "paratext-title": "Paratext",
        "paratext-preface": "Paratext",
        "paratext-review": "Paratext",
        genre: "Architext",
        narrative: "Metatext",
        serialization: "Hypertext", chapter: "Paratext", prompt: "Paratext"
      };
      setHighlightedTranstext(records.map(record => ({
        ...record,
        tab: tabsByType[record.type] || null,
        annotationId: record.id
      })));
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

    function deleteAllusion(id) {
      setAllusions(items => items.filter(item => item.id !== id));
      setAnnotations(items => items.filter(item => item.id !== id));
      setAnnotationRecords(items => items.filter(item => item.id !== id));
      setHighlightedTranstext(items => items.filter(item => item.annotationId !== id && item.id !== id));
      setSelection(null);
      setHoverContext(null);
      setMenuMode("hidden");
    }

    function deleteAnnotation(id) {
      const annotation = annotations.find(item => item.id === id);
      if (!annotation) return;
      if (annotation.type === "allusion") { deleteAllusion(id); return; }
      if (annotation.type === "fictionalization") setHighlights(items => items.filter(item => item.id !== id));
      if (annotation.type === "narrative") setNarrativeHighlights(items => items.filter(item => item.id !== id));
      setAnnotations(items => items.filter(item => item.id !== id));
      setAnnotationRecords(items => items.filter(item => item.id !== id));
      setHighlightedTranstext(items => items.filter(item => (item.annotationId || item.id) !== id));
      setSelection(null);
      setHoverContext(null);
      setMenuMode("hidden");
    }

    function deleteFictionalization(id) {
      const annotationIds = new Set(annotationRecords
        .filter(item => item.type === "fictionalization" && item.entityId === id)
        .map(item => item.id));
      setFictionalizations(items => items.filter(item => item.id !== id));
      setHighlights(items => items.filter(item =>
        item.fictionalizationId !== id && !annotationIds.has(item.id)
      ));
      setAnnotations(items => items.filter(item => !annotationIds.has(item.id)));
      setAnnotationRecords(items => items.filter(item => !annotationIds.has(item.id)));
      setHighlightedTranstext(items => items.filter(item =>
        !annotationIds.has(item.annotationId || item.id)
      ));
      setSelection(null);
      setHoverContext(null);
      setMenuMode("hidden");
    }

    function applyGenre(id) {
      const genre = architext.genres.find(item => item.id === id);
      if (genre) applyAnnotation("genre", id, genre.color);
    }

    function clearContext(tab) {
      const target = selection || hoverContext;
      const typesByTab = {
        Intertext: ["allusion"],
        Hypertext: ["fictionalization", "serialization"],
        Paratext: ["paratext-title", "paratext-preface", "paratext-review", "chapter", "prompt"],
        Architext: ["genre"],
        Metatext: ["narrative"]
      };
      const types = typesByTab[tab] || [];
      const matchesTarget = item => {
        if (!target) return false;
        if (target.annotationIds || target.annotationId) {
          const ids = target.annotationIds || [target.annotationId];
          return ids.includes(item.id);
        }
        return item.start < target.end && item.end > target.start;
      };
      const removedIds = new Set(annotations
        .filter(item => types.includes(item.type) && matchesTarget(item))
        .map(item => item.id));
      if (target && target.clear) target.clear(types);
      if (tab === "Intertext") {
        setAllusions(items => items.filter(item => !removedIds.has(item.id)));
      }
      if (tab === "Hypertext") {
        setHighlights(items => items.filter(item => !removedIds.has(item.id)));
      }
      if (tab === "Metatext") {
        setNarrativeHighlights(items => items.filter(item => !removedIds.has(item.id)));
      }
      setAnnotationRecords(items => items.filter(item => !removedIds.has(item.id)));
      setSelection(null);
      setHoverContext(null);
      setHighlightedTranstext([]);
      setMenuMode("hidden");
    }

    function updateAnnotatedText(values) {
      setAllusions(items => items.map(item =>
        values[item.id] !== undefined
          ? { ...item, selectedText: values[item.id] }
          : item
      ));
    }

    function baseProjectData() {
      return { text, annotations, fictionalizations, highlights, allusions, allusionColor, narrativeParts, narrativeHighlights, paratext, architext, annotationRecords, serializationParts, selectedSerializationId, chapters, selectedChapterId, prompt, promptColor, activeSidebarTab };
    }

    function projectData() {
      const currentData = baseProjectData();
      return {
        ...currentData,
        currentTextId,
        textLibrary: textLibrary.map(item => item.id === currentTextId ? { ...item, title: paratext.title || "Untitled", data: currentData } : item)
      };
    }

    function historyData() {
      const { activeSidebarTab: _activeSidebarTab, ...content } = baseProjectData();
      return {
        ...content,
        currentTextId,
        textLibrary: textLibrary.map(item => item.id === currentTextId ? { ...item, title: paratext.title || "Untitled", data: content } : item)
      };
    }

    function createNewProject() {
      setText(""); setSerializationParts([]); setSelectedSerializationId(null); setChapters([]); setSelectedChapterId(null); setPrompt(""); setPromptColor("#d9e8ff");
      setAnnotations([]);
      setFictionalizations([]);
      setHighlights([]);
      setAllusions([]);
      setAllusionColor("#d9e8ff");
      setNarrativeParts([]);
      setNarrativeHighlights([]);
      setParatext({
        title: "",
        titleColor: "#fce5cd",
        preface: "",
        prefaceColor: "#d9ead3",
        reviews: []
      });
      setArchitext({
        genres: [{ id: "genre-default", name: "", color: randomHighlightColor() }],
        selectedLengthCategory: "short-story",
        poeticForm: [],
        wordCounts: [
          { id: "flash-fiction", type: "Flash Fiction", words: 500 },
          { id: "short-story", type: "Short Story", words: 5000 },
          { id: "novelette", type: "Novelette", words: 17500 },
          { id: "novella", type: "Novella", words: 40000 },
          { id: "novel", type: "Novel", words: 80000 },
          { id: "epic", type: "Epic", words: 120000 }
        ]
      });
      setAnnotationRecords([]);
      setSelection(null);
      setHoverContext(null);
      setHighlightedTranstext([]);
      setMenuMode("hidden");
      nextId.current = 1;
    }

    function restoreProject(data) {
      if (Array.isArray(data.textLibrary)) setTextLibrary(data.textLibrary);
      if (data.currentTextId) { setCurrentTextId(data.currentTextId); localStorage.setItem("piddock-current-text-id", data.currentTextId); }
      setText(data.text);
      setAnnotations(data.annotations);
      setFictionalizations(data.fictionalizations);
      setHighlights(data.highlights);
      setAllusions(data.allusions);
      setAllusionColor(data.allusionColor);
      setNarrativeParts(data.narrativeParts);
      setNarrativeHighlights(data.narrativeHighlights);
      setParatext(data.paratext);
      setArchitext({ ...data.architext, poeticForm: Array.isArray(data.architext?.poeticForm) ? data.architext.poeticForm : [] });
      setAnnotationRecords(data.annotationRecords);
      setSerializationParts(data.serializationParts || []); setSelectedSerializationId(data.selectedSerializationId || null);
      setChapters(data.chapters || []); setSelectedChapterId(data.selectedChapterId || null); setPrompt(data.prompt || ""); setPromptColor(data.promptColor || "#d9e8ff");
      if (data.activeSidebarTab) setActiveSidebarTab(data.activeSidebarTab);
      nextId.current = Date.now();
      setSelection(null);
      setHoverContext(null);
      setHighlightedTranstext([]);
      setMenuMode("hidden");
    }

    if (!history.current) {
      history.current = { past: [], future: [], current: JSON.stringify(historyData()) };
    }

    function travelHistory(direction) {
      const state = history.current;
      if (!state) return;
      const source = direction === "undo" ? state.past : state.future;
      const destination = direction === "undo" ? state.future : state.past;
      if (!source.length) return;
      destination.push(state.current);
      const snapshot = source.pop();
      const previousData = JSON.parse(state.current);
      const nextData = JSON.parse(snapshot);
      const changedKeys = Object.keys(nextData).filter(key =>
        JSON.stringify(previousData[key]) !== JSON.stringify(nextData[key])
      );
      const textChanged = previousData.text !== nextData.text;
      const tabForKey = {
        allusions: "Intertext",
        allusionColor: "Intertext",
        fictionalizations: "Hypertext",
        highlights: "Hypertext",
        paratext: "Paratext",
        architext: "Architext",
        narrativeParts: "Metatext", narrativeHighlights: "Metatext", serializationParts: "Hypertext", chapters: "Paratext", prompt: "Paratext", promptColor: "Paratext", textLibrary: "Extratext", currentTextId: "Extratext"
      };
      const previousLibraryMeta = (previousData.textLibrary || []).map(item => ({ id: item.id, title: item.title, color: item.color }));
      const nextLibraryMeta = (nextData.textLibrary || []).map(item => ({ id: item.id, title: item.title, color: item.color }));
      const libraryMetadataChanged = JSON.stringify(previousLibraryMeta) !== JSON.stringify(nextLibraryMeta);
      let modifiedTab = previousData.currentTextId !== nextData.currentTextId || (libraryMetadataChanged && !changedKeys.includes("paratext"))
        ? "Extratext"
        : changedKeys.map(key => tabForKey[key]).find(Boolean);
      if (!modifiedTab && changedKeys.includes("annotations")) {
        const oldIds = new Set((previousData.annotations || []).map(item => item.id));
        const newIds = new Set((nextData.annotations || []).map(item => item.id));
        const changedIds = [...oldIds].filter(id => !newIds.has(id))
          .concat([...newIds].filter(id => !oldIds.has(id)));
        const records = (previousData.annotationRecords || []).concat(nextData.annotationRecords || []);
        const tabByType = {
          allusion: "Intertext",
          extratext: "Extratext",
          fictionalization: "Hypertext",
          "paratext-title": "Paratext",
          "paratext-preface": "Paratext",
          "paratext-review": "Paratext",
          genre: "Architext",
          narrative: "Metatext"
        };
        modifiedTab = changedIds.map(id => {
          const record = records.find(item => item.id === id);
          return record && tabByType[record.type];
        }).find(Boolean);
      }
      if (modifiedTab === "Extratext") {
        setContextOpen(true);
        setAbtextOpen(false);
        setLastOpenedSidebar("context");
        setActiveContextTab("Extratext");
      } else if (textChanged || !modifiedTab) {
        setAbtextOpen(false);
      } else {
        setContextOpen(false);
        setAbtextOpen(true);
        setLastOpenedSidebar("abtext");
        setActiveSidebarTab(modifiedTab);
      }
      state.current = snapshot;
      pendingHistorySnapshot.current = snapshot;
      setHistoryVersion(version => version + 1);
      restoreProject(nextData);
    }

    React.useEffect(() => {
      const snapshot = JSON.stringify(historyData());
      if (pendingHistorySnapshot.current === snapshot) {
        history.current.current = snapshot;
        pendingHistorySnapshot.current = null;
      } else if (snapshot !== history.current.current) {
        history.current.past.push(history.current.current);
        if (history.current.past.length > 100) history.current.past.shift();
        history.current.current = snapshot;
        history.current.future = [];
      }
      setHistoryVersion(version => version + 1);
    }, [text, annotations, fictionalizations, highlights, allusions, allusionColor, narrativeParts, narrativeHighlights, paratext, architext, annotationRecords, serializationParts, selectedSerializationId, chapters, selectedChapterId, prompt, promptColor, textLibrary, currentTextId]);

    React.useEffect(() => {
      try {
        localStorage.setItem("piddock-project", JSON.stringify({
          format: "piddock",
          version: 1,
          savedAt: new Date().toISOString(),
          data: projectData()
        }));
      } catch (error) {
        console.warn("Unable to save the Piddock project locally.", error);
      }
    }, [text, annotations, fictionalizations, highlights, allusions, allusionColor, narrativeParts, narrativeHighlights, paratext, architext, annotationRecords, serializationParts, selectedSerializationId, chapters, selectedChapterId, prompt, promptColor, abtextOpen, activeSidebarTab, textLibrary, currentTextId]);

    React.useEffect(() => {
      try { localStorage.setItem("piddock-text-library", JSON.stringify(textLibrary));
      } catch (error) { console.warn("Unable to save the text library.", error); }
    }, [textLibrary]);

    React.useEffect(() => { if (currentTextId) localStorage.setItem("piddock-current-text-id", currentTextId); }, [currentTextId]);

    React.useEffect(() => {
      if (!currentTextId) return;
      setTextLibrary(items => items.map(item => item.id === currentTextId ? { ...item, title: paratext.title || "Untitled", data: baseProjectData() } : item));
    }, [currentTextId, text, annotations, fictionalizations, highlights, allusions, allusionColor, narrativeParts, narrativeHighlights, paratext, architext, annotationRecords, serializationParts, selectedSerializationId, chapters, selectedChapterId, prompt, promptColor, activeSidebarTab]);

    function createText(title) {
      const id = "text-" + Date.now();
      const blank = {
        text: "", annotations: [], fictionalizations: [], highlights: [], allusions: [], allusionColor: "#d9e8ff",
        narrativeParts: [], narrativeHighlights: [],
        paratext: { title, titleColor: "#fce5cd", preface: "", prefaceColor: "#d9ead3", reviews: [] },
        architext: { genres: [{ id: "genre-default", name: "", color: randomHighlightColor() }], selectedLengthCategory: "short-story", poeticForm: [], wordCounts: [
          { id: "flash-fiction", type: "Flash Fiction", words: 500 }, { id: "short-story", type: "Short Story", words: 5000 },
          { id: "novelette", type: "Novelette", words: 17500 }, { id: "novella", type: "Novella", words: 40000 },
          { id: "novel", type: "Novel", words: 80000 }, { id: "epic", type: "Epic", words: 120000 }
        ]},
        annotationRecords: [], serializationParts: [], selectedSerializationId: null, chapters: [], selectedChapterId: null,
        prompt: "", promptColor: "#d9e8ff", activeSidebarTab: "Intertext"
      };
      const item = { id, title, color: randomHighlightColor(), data: blank };
      setCurrentTextId(id); localStorage.setItem("piddock-current-text-id", id); restoreProject(blank);
      setTextLibrary(items => [{ ...item }, ...items]);
      setActiveContextTab("Extratext");
    }
    function selectLibraryText(item) { setCurrentTextId(item.id); localStorage.setItem("piddock-current-text-id", item.id); restoreProject(item.data); }
    function importTextFile(file) {
      const reader = new FileReader();
      reader.onload = () => {
        const title = file.name.replace(/\.(txt|md)$/i, "") || "Untitled";
        createText(title);
        setText(String(reader.result || "").replace(/\r\n?/g, "\n"));
      };
      reader.onerror = () => console.error("Unable to read the selected text file.");
      reader.readAsText(file);
    }
    function updateTextColor(id, color) { setTextLibrary(items => items.map(item => item.id === id ? { ...item, color } : item)); }
    function renameText(id, title) {
      setTextLibrary(items => items.map(item => item.id === id ? {
        ...item,
        title,
        data: { ...item.data, paratext: { ...(item.data?.paratext || {}), title } }
      } : item));
      if (id === currentTextId) setParatext(value => ({ ...value, title }));
    }
    function deleteLibraryText(id) {
      const remaining = textLibrary.filter(item => item.id !== id);
      if (currentTextId === id) {
        if (remaining.length) { setCurrentTextId(remaining[0].id); restoreProject(remaining[0].data); }
        else { const blank = emptyProjectData("Untitled"); const item = { id: "text-" + Date.now(), title: "Untitled", color: randomHighlightColor(), data: blank }; setCurrentTextId(item.id); restoreProject(blank); setTextLibrary([item]); localStorage.setItem("piddock-current-text-id", item.id); return; }
      }
      setTextLibrary(remaining);
    }
    function openProject(data) {
      const title = data.paratext && data.paratext.title ? data.paratext.title : "Untitled";
      const importedLibrary = Array.isArray(data.textLibrary) && data.textLibrary.length ? data.textLibrary : null;
      const id = importedLibrary ? (data.currentTextId || importedLibrary[0].id) : (currentTextId || "text-" + Date.now());
      setCurrentTextId(id);
      restoreProject(data);
      if (importedLibrary) {
        setTextLibrary(importedLibrary);
      } else {
        setTextLibrary(items => items.some(item => item.id === id)
          ? items.map(item => item.id === id ? { ...item, title, data: baseProjectData() } : item)
          : [{ id, title, color: randomHighlightColor(), data: baseProjectData() }, ...items]);
      }
      setActiveContextTab("Extratext");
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
        .filter(item => item.type === "serialization" || item.type === "chapter" || item.type === "prompt")
        .map(item => ({ id: item.id, type: item.type, color: item.type === "serialization" ? (serializationParts.find(part => part.id === item.entityId) || {}).color || "#dddddd" : item.type === "chapter" ? (chapters.find(chapter => chapter.id === item.entityId) || {}).color || "#dddddd" : promptColor })),
      ...annotationRecords
        .filter(item => item.type === "extratext")
        .map(item => ({ id: item.id, type: "extratext", color: (textLibrary.find(entry => entry.id === item.entityId) || {}).color || "#d9e8ff" })),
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
      h("header", { className: "top-bar" },
        h(ContextToggle, { isOpen: contextOpen, onClick: () => { const next = !contextOpen; setContextOpen(next); if (next) { setLastOpenedSidebar("context"); setAbtextOpen(false); setMenuMode("hidden"); } } }),
        h("div", { className: "history-actions", "aria-label": "Project and history actions" },
          h(Save, { data: projectData(), title: paratext.title }),
          h(Open, { onOpen: openProject }),
          h(Undo, { disabled: history.current.past.length === 0, onClick: () => travelHistory("undo") }),
          h(Redo, { disabled: history.current.future.length === 0, onClick: () => travelHistory("redo") })
        ),
        h(AbtextToggle, { isOpen: abtextOpen, onClick: () => { const next = !abtextOpen; setAbtextOpen(next); if (next) { setLastOpenedSidebar("abtext"); setContextOpen(false); } else setMenuMode("hidden"); } })
      ),
      h("main", { className: "workspace" },
        h(Text, {
          value: text,
          onChange: value => {
            setText(value);
            if (selectedSerializationId) setSerializationParts(items => items.map(item => item.id === selectedSerializationId ? { ...item, text: value } : item));
            if (selectedChapterId) setChapters(items => items.map(item => item.id === selectedChapterId ? { ...item, text: value } : item));
          },
          activeTab: activeSidebarTab,
          sidebarOpen: abtextOpen,
          annotationStyles,
          poeticForm: architext.poeticForm || [],
          onSelectionChange: handleSelection,
          onHoverContext: handleHover,
          annotations,
          onAnnotationsChange: setAnnotations,
          onAnnotatedTextChange: updateAnnotatedText
        })
      ),
      h(Context, {
        isOpen: contextOpen, activeTab: activeContextTab, onActiveTabChange: setActiveContextTab,
        data: projectData(), title: paratext.title, texts: textLibrary,
        onTextsChange: setTextLibrary,
        onCreateText: createText, onImport: importTextFile, onSelectText: selectLibraryText, onDeleteText: deleteLibraryText, onTextColorChange: updateTextColor, onRenameText: renameText, currentTextId
      }),
      h(Abtext, { isOpen: abtextOpen,
        activeTab: activeSidebarTab,
        onActiveTabChange: setActiveSidebarTab,
        fictionalizations,
        onFictionalizationsChange: setFictionalizations,
        onAddFictionalization: addFictionalization,
        onDeleteFictionalization: deleteFictionalization,
        allusions,
        onAllusionsChange: setAllusions,
        onDeleteAllusion: deleteAllusion,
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
        serializationParts, onSerializationPartsChange: setSerializationParts, onAddSerializationPart: addSerializationPart, onSelectSerializationPart: selectSerializationPart, selectedSerializationId,
        chapters, onChaptersChange: setChapters, onAddChapter: addChapter, onSelectChapter: selectChapter, selectedChapterId,
        prompt, onPromptChange: setPrompt, promptColor, onPromptColorChange: setPromptColor,
        annotations, text, onDeleteAnnotation: deleteAnnotation
      }),
      h(TranstextTooltip, {
        position: tooltipPosition,
        visible: !contextOpen && menuMode === "tooltip" && !!hoverContext && highlightedTranstext.some(item => item.tab === activeSidebarTab),
        onClick: () => setMenuMode("full")
      }),
      h(TranstextMenu, {
        selection,
        hoverContext,
        highlightedTranstext,
        mode: contextOpen ? "hidden" : menuMode,
        position: menuPosition,
        fictionalizations,
        sidebarActiveTab: lastOpenedSidebar === "context" ? activeContextTab : activeSidebarTab,
        sidebarKind: lastOpenedSidebar,
        texts: textLibrary,
        currentTextId,
        onSelectText: item => { selectLibraryText(item); setSelection(null); setHoverContext(null); setMenuMode("hidden"); },
        paratext,
        architext,
        narrativeParts,
        onApplyParatext: applyParatext,
        onApplyReview: applyReview,
        onApplyGenre: applyGenre,
        onApplyNarrativePart: applyNarrativePart,
        serializationParts, chapters, prompt, promptColor,
        onApplySerializationPart: id => { const part = serializationParts.find(item => item.id === id); if (part) applyAnnotation("serialization", id, part.color); },
        onApplyChapter: id => { const chapter = chapters.find(item => item.id === id); if (chapter) applyAnnotation("chapter", id, chapter.color); },
        onApplyPrompt: () => applyAnnotation("prompt", "prompt", promptColor),
        onExpand: () => setMenuMode("full"),
        onApply: applyFictionalization,
        onAddAllusion: () => applyAnnotation("allusion", null, allusionColor),
onApplyExtratext: id => { const item = textLibrary.find(entry => entry.id === id); if (item) applyAnnotation("extratext", id, item.color); },
        onClear: clearContext
      })
    );
  }

  const rootElement = document.getElementById("root");
  const root = ReactDOM.createRoot(rootElement);
  root.render(h(PiddockError, null, h(App)));
})();
