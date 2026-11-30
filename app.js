(function () {
  const h = React.createElement;

  function App() {
    const [text, setText] = React.useState("");
    const [contextOpen, setContextOpen] = React.useState(false);
    const [fictionalizations, setFictionalizations] = React.useState([]);
    const [highlights, setHighlights] = React.useState([]);
    const [selection, setSelection] = React.useState(null);
    const nextId = React.useRef(1);

    function addFictionalization() {
      const id = "fictionalization-" + nextId.current++;
      setFictionalizations((items) => items.concat({
        id,
        fictionalization: "",
        fictionalized: "",
        color: "#fff2a8",
        context: ""
      }));
    }

    function updateText(nextText) {
      let prefix = 0;
      while (prefix < text.length && prefix < nextText.length && text[prefix] === nextText[prefix]) prefix++;

      let suffix = 0;
      while (
        suffix < text.length - prefix &&
        suffix < nextText.length - prefix &&
        text[text.length - 1 - suffix] === nextText[nextText.length - 1 - suffix]
      ) suffix++;

      const oldEnd = text.length - suffix;
      const delta = nextText.length - text.length;

      setHighlights((items) => items.flatMap((item) => {
        if (item.end <= prefix) return [item];
        if (item.start >= oldEnd) return [{ ...item, start: item.start + delta, end: item.end + delta }];
        return [];
      }));
      setText(nextText);
    }

    function applyFictionalization(id) {
      if (!selection) return;
      setHighlights((items) => items.filter((item) => item.end <= selection.start || item.start >= selection.end).concat({
        id: "highlight-" + Date.now() + "-" + nextId.current++,
        start: selection.start,
        end: selection.end,
        fictionalizationId: id
      }));
      setSelection(null);
    }

    return h(
      React.Fragment,
      null,
      h("main", { className: "workspace" },
        h(Text, {
          value: text,
          onChange: updateText,
          highlights,
          fictionalizations,
          onSelectionChange: setSelection
        })
      ),
      h(ToggleContext, {
        isOpen: contextOpen,
        onClick: () => setContextOpen((open) => !open)
      }),
      h(Context, {
        isOpen: contextOpen,
        fictionalizations,
        onFictionalizationsChange: setFictionalizations,
        onAddFictionalization: addFictionalization
      }),
      h(ContextMenu, {
        selection,
        fictionalizations,
        onApply: applyFictionalization
      })
    );
  }

  const root = ReactDOM.createRoot(document.getElementById("root"));
  root.render(h(App));
})();