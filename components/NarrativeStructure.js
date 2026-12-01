(function () {
  const h = React.createElement;
  function NarrativeStructure({ parts, onChange, onAdd }) {
    const dragRef = React.useRef(null);
    function updatePart(id, changes) {
      onChange(parts.map((part) => part.id === id ? { ...part, ...changes } : part));
    }
    function movePart(from, to) {
      if (from === null || to === null || from === to || from < 0 || to < 0 || from >= parts.length || to >= parts.length) return;
      const next = parts.slice();
      const moved = next.splice(from, 1)[0];
      next.splice(to, 0, moved);
      onChange(next);
      dragRef.current = to;
    }
    function handlePointerDown(event, index) {
      if (event.pointerType !== "touch") return;
      dragRef.current = index;
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    function handlePointerMove(event) {
      if (event.pointerType !== "touch" || dragRef.current === null) return;
      const rows = Array.from(event.currentTarget.closest(".narrative-structure-list").querySelectorAll(".narrative-part"));
      const target = rows.findIndex((row) => {
        const rect = row.getBoundingClientRect();
        return event.clientY >= rect.top && event.clientY <= rect.bottom;
      });
      if (target !== -1 && target !== dragRef.current) movePart(dragRef.current, target);
    }
    function handlePointerUp() { dragRef.current = null; }
    function handleDragStart(event, index) {
      event.dataTransfer.setData("text/plain", String(index));
      event.dataTransfer.effectAllowed = "move";
    }
    function handleDrop(event, index) {
      event.preventDefault();
      movePart(Number(event.dataTransfer.getData("text/plain")), index);
      dragRef.current = null;
    }
    return h("section", { className: "narrative-structure" },
      h("div", { className: "narrative-structure-heading" },
        h("h2", null, "Narrative Structure"),
        h("button", { type: "button", className: "add-narrative-part", onClick: onAdd, "aria-label": "Add part", title: "Add part" }, h(Icon, { name: "plus" }))
      ),
      h("div", { className: "narrative-structure-list" },
        parts.map((part, index) => h("article", {
          className: "narrative-part",
          key: part.id,
          onDragOver: (event) => event.preventDefault(),
          onDrop: (event) => handleDrop(event, index)
        },
          h("button", {
            type: "button",
            className: "narrative-part-handle",
            draggable: true,
            onDragStart: (event) => handleDragStart(event, index),
            onPointerDown: (event) => handlePointerDown(event, index),
            onPointerMove: handlePointerMove,
            onPointerUp: handlePointerUp,
            onPointerCancel: handlePointerUp,
            "aria-label": "Drag to reorder part " + (index + 1),
            title: "Drag to reorder"
          }, h(Icon, { name: "grip" })),
          h("input", { className: "narrative-part-color", type: "color", value: part.color, onChange: (event) => updatePart(part.id, { color: event.target.value }), "aria-label": "Highlight colour for part " + (index + 1) }),
          h("textarea", { value: part.description, rows: 2, placeholder: "Describe this part...", "aria-label": "Narrative part " + (index + 1), onChange: (event) => updatePart(part.id, { description: event.target.value }) }),
          h("button", { type: "button", className: "delete-narrative-part", onClick: () => onChange(parts.filter(item => item.id !== part.id)), "aria-label": "Delete narrative part " + (index + 1), title: "Delete part" }, h(Icon, { name: "trash-2" }), h("span", null, "Delete"))
        ))
      )
    );
  }
  window.NarrativeStructure = NarrativeStructure;
})();