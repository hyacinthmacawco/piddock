(function () {
  const h = React.createElement;
  function Allusions({ items, onChange, color, onColorChange }) {
    const [editing, setEditing] = React.useState({});
    function updateItem(id, changes) {
      onChange(items.map(item => item.id === id ? { ...item, ...changes } : item));
    }
    function toggleEditing(id) {
      setEditing(current => ({ ...current, [id]: !current[id] }));
    }
    function hypotextHref(value) {
      let path = (value || "").trim();
      if (path.includes("://")) {
        path = path.split("://")[1] || "";
        const slash = path.indexOf("/");
        path = slash >= 0 ? path.slice(slash + 1) : "";
      }
      while (path.startsWith("/")) path = path.slice(1);
      if (path.startsWith("piddock/")) path = path.slice(8);
      return path ? "https://hyacinthmacawco.github.io/piddock/" + path : "";
    }
    return h("section", { className: "allusions" },
      h("div", { className: "allusions-heading" },
        h("h3", null, "Allusions"),
        h("input", { className: "allusions-color", type: "color", value: color, onChange: event => onColorChange(event.target.value), "aria-label": "Allusion highlight colour", title: "Allusion highlight colour" })
      ),
      h("div", { className: "allusions-list", "aria-label": "Allusions list" },
        items.map(item => {
          const name = item.hypotextName || item.reference || "";
          const url = item.hypotextUrl || "";
          const href = hypotextHref(url);
          return h("article", { className: "allusion-item", key: item.id },
            h("div", { className: "allusion-main-row" },
              h("span", { className: "allusion-selected-text" }, item.selectedText),
              h("span", { className: "allusion-arrow", "aria-hidden": "true" },
                h("svg", { viewBox: "0 0 24 24", width: 18, height: 18, fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round" },
                  h("path", { d: "M4 12h15M13 6l6 6-6 6" })
                )
              ),
              h("div", { className: "allusion-hypotext" },
                !editing[item.id]
                  ? (href
                    ? h("a", { className: "allusion-hypotext-link", href, target: "_blank", rel: "noopener noreferrer" }, name || url)
                    : h("span", { className: "allusion-hypotext-name" }, name || "Hypotext not set"))
                  : h("div", { className: "allusion-hypotext-fields" },
                    h("input", { type: "text", value: name, placeholder: "Hypotext name", "aria-label": "Hypotext name", onChange: event => updateItem(item.id, { hypotextName: event.target.value, reference: event.target.value }) }),
                    h("input", { type: "text", value: url, placeholder: "URL path", "aria-label": "Hypotext URL path", onChange: event => updateItem(item.id, { hypotextUrl: event.target.value }) })
                  ),
                h("button", { type: "button", className: "edit-hypotext", onClick: () => toggleEditing(item.id), "aria-label": editing[item.id] ? "Finish editing" : "Edit hypotext link", title: editing[item.id] ? "Finish editing" : "Edit hypotext link" },
                  h("svg", { viewBox: "0 0 24 24", width: 16, height: 16, fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" },
                    editing[item.id] ? h("path", { d: "M5 12l4 4L19 6" }) : h("path", { d: "M12 20h9M16.5 3.5a2.1 2.1 0 013 3L8 18l-4 1 1-4Z" })
                  )
                )
              )
            ),
            h("textarea", { className: "allusion-description", rows: 2, value: item.description || "", placeholder: "Description", "aria-label": "Allusion description", onChange: event => updateItem(item.id, { description: event.target.value }) })
          );
        })
      )
    );
  }
  window.Allusions = Allusions;
})();