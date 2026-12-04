(function () {
  const h = React.createElement;
  function Allusions({ items, onChange, onDelete, color, onColorChange, annotations = [], text = "" }) {
    const [editing, setEditing] = React.useState({});
    function updateItem(id, changes) {
      onChange(items.map(item => item.id === id ? { ...item, ...changes } : item));
    }
    function toggleEditing(id) {
      setEditing(current => ({ ...current, [id]: !current[id] }));
    }
    function hypotextHref(value) {
      const url = (value || "").trim();
      if (!url) return "";
      if (/^(https?:|mailto:|tel:|\/\/)/i.test(url)) return url;
      return "https://" + url.replace(/^\/+/, "");
    }
    return h("section", { className: "allusions" },
      h(PiddockElement, { title: "Allusion", onAdd: () => onChange(items.concat({ id: "allusion-" + Date.now(), selectedText: "", reference: "", description: "", hypotextName: "", hypotextUrl: "", color: color || "#d9e8ff" })), color, onColorChange, texts: annotations.filter(item => item.type === "allusion").map(item => ({ id: item.id, text: text.slice(item.start, item.end) })), onDeleteText: onDelete }),
      h("div", { className: "allusions-list", "aria-label": "Allusions list" },
        items.map(item => {
          const name = item.hypotextName || item.reference || "";
          const url = item.hypotextUrl || "";
          const href = hypotextHref(url);
          return h("article", { className: "allusion-item", key: item.id },
            h("div", { className: "allusion-main-row" },
              h("span", { className: "allusion-selected-text" }, item.selectedText),
              h("span", { className: "allusion-arrow", "aria-hidden": "true" },
                h(Icon, { name: "arrow-right" })
              ),
              h("div", { className: "allusion-hypotext" },
                !editing[item.id]
                  ? (href
                    ? h("a", { className: "allusion-hypotext-link", href, target: "_blank", rel: "noopener noreferrer" }, name || url)
                    : h("span", { className: "allusion-hypotext-name" }, name || "Hypotext not set"))
                  : h("div", { className: "allusion-hypotext-fields" },
                    h("input", { type: "text", value: name, placeholder: "Hypotext name", "aria-label": "Hypotext name", onChange: event => updateItem(item.id, { hypotextName: event.target.value, reference: event.target.value }) }),
                    h("input", { type: "text", value: url, placeholder: "URL", "aria-label": "Hypotext URL path", onChange: event => updateItem(item.id, { hypotextUrl: event.target.value }) })
                  ),
                h("button", { type: "button", className: "edit-hypotext", onClick: () => toggleEditing(item.id), "aria-label": editing[item.id] ? "Finish editing" : "Edit hypotext link", title: editing[item.id] ? "Finish editing" : "Edit hypotext link" },
                  h(Icon, { name: "pencil" })
                )
              )
            ),
            h("button", {
              type: "button",
              className: "delete-allusion",
              onClick: () => onDelete(item.id),
              "aria-label": "Delete allusion",
              title: "Delete allusion"
            }, h(Icon, { name: "trash-2" })),
            h("textarea", { className: "allusion-description", rows: 2, value: item.description || "", placeholder: "Description", "aria-label": "Allusion description", onChange: event => updateItem(item.id, { description: event.target.value }) })
          );
        })
      )
    );
  }
  window.Allusions = Allusions;
})();