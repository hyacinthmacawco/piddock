(function () {
  const h = React.createElement;
  function PoeticForm({ items = [], onChange }) {
    const dragRef = React.useRef(null);
    function move(from, to) {
      if (from === null || from === to || from < 0 || to < 0 || from >= items.length || to >= items.length) return;
      const next = items.slice();
      const moved = next.splice(from, 1)[0];
      next.splice(to, 0, moved);
      onChange(next);
      dragRef.current = to;
    }
    function add() {
      onChange(items.concat({ id: "poetic-line-" + Date.now() + "-" + items.length, syllables: "" }));
    }
    function handleDrop(event, index) {
      event.preventDefault();
      move(Number(event.dataTransfer.getData("text/plain")), index);
      dragRef.current = null;
    }
    function handlePointerDown(event, index) {
      if (event.pointerType !== "touch") return;
      dragRef.current = index;
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    function handlePointerMove(event) {
      if (event.pointerType !== "touch" || dragRef.current === null) return;
      const list = event.currentTarget.closest(".poetic-form-list");
      if (!list) return;
      const rows = Array.from(list.querySelectorAll(".poetic-form-row"));
      const target = rows.findIndex(row => {
        const rect = row.getBoundingClientRect();
        return event.clientY >= rect.top && event.clientY <= rect.bottom;
      });
      if (target !== -1 && target !== dragRef.current) move(dragRef.current, target);
    }
    return h("section", { className: "poetic-form" },
      h(PiddockElement, { title: "Poetic Form", onAdd: add },
        h("div", { className: "poetic-form-list" },
          items.map((item, index) => h("div", {
            className: "poetic-form-row",
            key: item.id,
            onDragOver: event => event.preventDefault(),
            onDrop: event => handleDrop(event, index)
          },
            h("button", {
              type: "button",
              className: "poetic-form-handle",
              draggable: true,
              onDragStart: event => { event.dataTransfer.setData("text/plain", String(index)); event.dataTransfer.effectAllowed = "move"; },
              onPointerDown: event => handlePointerDown(event, index),
              onPointerMove: handlePointerMove,
              onPointerUp: () => { dragRef.current = null; },
              onPointerCancel: () => { dragRef.current = null; },
              "aria-label": "Reorder poetic line " + (index + 1),
              title: "Drag to reorder"
            }, h(Icon, { name: "grip" })),
            h("input", {
              className: "poetic-form-target",
              type: "number",
              min: 1,
              step: 1,
              value: item.syllables ?? "",
              placeholder: "Line " + (index + 1) + " syllables",
              "aria-label": "Target syllable count for line " + (index + 1),
              onChange: event => onChange(items.map(entry => entry.id === item.id ? { ...entry, syllables: event.target.value } : entry))
            }),
            h("button", {
              type: "button",
              className: "poetic-form-delete",
              onClick: () => onChange(items.filter(entry => entry.id !== item.id)),
              "aria-label": "Delete poetic line " + (index + 1),
              title: "Delete line"
            }, h(Icon, { name: "trash-2" }))
          ))
        )
      )
    );
  }
  window.PoeticForm = PoeticForm;
})();
