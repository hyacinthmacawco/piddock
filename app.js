(function () {
  const h = React.createElement;

  function App() {
    const [text, setText] = React.useState("");
    const [contextOpen, setContextOpen] = React.useState(false);

    return h(
      React.Fragment,
      null,
      h("main", { className: "workspace" },
        h(Text, { value: text, onChange: setText })
      ),
      h(ToggleContext, {
        isOpen: contextOpen,
        onClick: () => setContextOpen((open) => !open)
      }),
      h(Context, { isOpen: contextOpen })
    );
  }

  const root = ReactDOM.createRoot(document.getElementById("root"));
  root.render(h(App));
})();
