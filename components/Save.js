(function () {
  const h = React.createElement;
  function Save({ data, title, onSave }) {
    function saveProject() {
      if (onSave) onSave();
      const file = { format: "piddock", version: 1, savedAt: new Date().toISOString(), data };
      const blob = new Blob([JSON.stringify(file, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      const now = new Date();
      const pad = value => String(value).padStart(2, "0");
      const dateTime = now.getFullYear() + "-" + pad(now.getMonth() + 1) + "-" + pad(now.getDate()) + "_" + pad(now.getHours()) + "-" + pad(now.getMinutes()) + "-" + pad(now.getSeconds());
      link.download = "Piddock_" + dateTime + ".json";
      link.click();
      URL.revokeObjectURL(url);
    }
    return h("button", { type: "button", className: "project-action", onClick: saveProject, title: "Save project", "aria-label": "Save project" }, h(Icon, { name: "save" }));
  }
  window.Save = Save;
})();