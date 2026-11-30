(function () {
  const h = React.createElement;

  function Transtext({ isOpen, fictionalizations, onFictionalizationsChange, onAddFictionalization }) {
    const [activeTab, setActiveTab] = React.useState("Intertext");
    const tabs = [
      { name: "Intertext", Component: Intertext },
      { name: "Hypertext", Component: Hypertext },
      { name: "Paratext", Component: Paratext },
      { name: "Metatext", Component: Metatext },
      { name: "Architext", Component: Architext }
    ];
    const ActiveComponent = tabs.find((tab) => tab.name === activeTab).Component;

    return h("aside", {
      className: "transtext-sidebar" + (isOpen ? " is-open" : ""),
      "aria-hidden": !isOpen,
      "aria-label": "Transtext"
    },
      h("nav", { className: "transtext-tabs", "aria-label": "Transtext categories" },
        tabs.map((tab) => h("button", {
          key: tab.name,
          type: "button",
          className: "transtext-tab" + (activeTab === tab.name ? " is-active" : ""),
          onClick: () => setActiveTab(tab.name),
          "aria-current": activeTab === tab.name ? "page" : undefined
        }, tab.name))
      ),
      h(ActiveComponent, {
        fictionalizations,
        onFictionalizationsChange,
        onAddFictionalization
      })
    );
  }

  window.Transtext = Transtext;
})();