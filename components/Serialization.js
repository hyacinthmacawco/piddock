(function () {
  const h = React.createElement;
  function Serialization(p) {
    const [editing, setEditing] = React.useState(null);
    const dragRef = React.useRef(null);
    function update(id, changes) {
      p.onChange(p.items.map(item => item.id === id ? { ...item, ...changes } : item));
    }
    function move(from, to) {
      if (from === null || to === null || from === to || from < 0 || to < 0 || from >= p.items.length || to >= p.items.length) return;
      const next = p.items.slice();
      const moved = next.splice(from, 1)[0];
      next.splice(to, 0, moved);
      p.onChange(next);
      dragRef.current = to;
    }
    function handleDragStart(event, index) {
      event.dataTransfer.setData("text/plain", String(index));
      event.dataTransfer.effectAllowed = "move";
    }
    function handleDrop(event, index) {
      event.preventDefault();
      const from = Number(event.dataTransfer.getData("text/plain"));
      move(from, index);
      dragRef.current = null;
    }
    function handlePointerDown(event, index) {
      if (event.pointerType !== "touch") return;
      dragRef.current = index;
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    function handlePointerMove(event) {
      if (event.pointerType !== "touch" || dragRef.current === null) return;
      const rows = Array.from(event.currentTarget.closest(".serialization-list").querySelectorAll(".serialization-item"));
      const target = rows.findIndex(row => {
        const rect = row.getBoundingClientRect();
        return event.clientY >= rect.top && event.clientY <= rect.bottom;
      });
      if (target !== -1 && target !== dragRef.current) move(dragRef.current, target);
    }
    function handlePointerUp() { dragRef.current = null; }
    return h("section", { className: "serialization-section" },
      h(PiddockElement, { title: "Serialization", onAdd: p.onAdd, texts: (p.annotations || []).filter(item => item.type === "serialization").map(item => ({ id: item.id, text: (p.text || "").slice(item.start, item.end) })), onDeleteText: p.onDeleteAnnotation },
        h("div", { className: "serialization-list" }, p.items.map((item, index) =>
        h("article", {
          key: item.id,
          className: "serialization-item" + (p.selectedId === item.id ? " is-active" : ""),
          onDragOver: event => event.preventDefault(),
          onDrop: event => handleDrop(event, index)
        },
          h("button", {
            type: "button", className: "serialization-part-handle", draggable: true,
            onDragStart: event => handleDragStart(event, index),
            onPointerDown: event => handlePointerDown(event, index),
            onPointerMove: handlePointerMove, onPointerUp: handlePointerUp, onPointerCancel: handlePointerUp,
            "aria-label": "Drag to reorder part " + (index + 1), title: "Drag to reorder"
          }, h(Icon, { name: "grip" })),
          h("span", { className: "serialization-number" }, index + 1),
          h(HighlightSelector, { value: item.color, onChange: color => update(item.id, { color }), ariaLabel: "Highlight colour for part " + (index + 1) }),
          editing === item.id
            ? h("input", {
                autoFocus: true, className: "serialization-editor-name", value: item.name,
                onChange: event => update(item.id, { name: event.target.value }),
                onBlur: () => setEditing(null),
                onKeyDown: event => { if (event.key === "Enter") setEditing(null); }
              })
            : h("button", { type: "button", className: "serialization-name", onClick: () => p.onSelect(item.id) }, item.name || "Untitled part"),
          h("button", { type: "button", title: "Rename part", "aria-label": "Rename part", onClick: () => setEditing(item.id) }, h(Icon, { name: "pencil" }))
        )
        ))
      )
    );
  }
  window.Serialization = Serialization;
})();