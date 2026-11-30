(function () {
  const h = React.createElement;
  function Transtext(props) {
    const tabs = [
      { name: "Intertext", Component: Intertext },
      { name: "Hypertext", Component: Hypertext },
      { name: "Paratext", Component: Paratext },
      { name: "Architext", Component: Architext },
      { name: "Metatext", Component: Metatext }
    ];
    const ActiveComponent = tabs.find((tab) => tab.name === props.activeTab).Component;
    return h("aside", { className: "transtext-sidebar" + (props.isOpen ? " is-open" : ""), "aria-hidden": !props.isOpen, "aria-label": "Transtext" },
      h("nav", { className: "transtext-tabs", "aria-label": "Transtext categories" },
        tabs.map((tab) => h("button", { key: tab.name, type: "button", className: "transtext-tab" + (props.activeTab === tab.name ? " is-active" : ""), onClick: () => props.onActiveTabChange(tab.name), "aria-current": props.activeTab === tab.name ? "page" : undefined }, tab.name))
      ),
      h(ActiveComponent, props)
    );
  }
  window.Transtext = Transtext;
})();