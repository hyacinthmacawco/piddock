(function () {
  class Error extends React.Component {
    constructor(props) {
      super(props);
      this.state = { hasError: false };
    }

    static getDerivedStateFromError() {
      return { hasError: true };
    }

    componentDidCatch(error, info) {
      console.error("Piddock failed while rendering.", error, info);
    }

    render() {
      if (this.state.hasError) {
        return React.createElement("main", { className: "piddock-error", role: "alert" },
          React.createElement("h1", null, "Piddock couldn't open."),
          React.createElement("p", null, "Something went wrong while loading the workspace."),
          React.createElement("p", null, "Reload the page to try again. If the problem continues, check the browser console for the error.")
        );
      }

      return this.props.children;
    }
  }

  window.PiddockError = Error;
})();
