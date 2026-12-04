(() => {
  const root = document.documentElement;
  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
  const storageKey = "excel-learning-theme";
  let selectedTheme;
  let toggle;

  function readTheme() {
    try {
      const savedTheme = localStorage.getItem(storageKey);
      selectedTheme = savedTheme === "light" || savedTheme === "dark" ? savedTheme : undefined;
    } catch {
      // The toggle still works if the browser blocks storage.
    }
  }

  function applyTheme() {
    const theme = selectedTheme ?? (systemTheme.matches ? "dark" : "light");
    root.dataset.theme = theme;
    toggle?.setAttribute("aria-pressed", String(theme === "dark"));
  }

  // Set the theme before the stylesheet loads so a saved choice applies on first paint.
  readTheme();
  applyTheme();
  systemTheme.addEventListener("change", applyTheme);
  window.addEventListener("pageshow", event => {
    if (event.persisted) {
      readTheme();
      applyTheme();
    }
  });

  document.addEventListener("DOMContentLoaded", () => {
    toggle = document.querySelector(".theme-toggle");
    applyTheme();
    toggle.hidden = false;
    toggle.addEventListener("click", () => {
      selectedTheme = root.dataset.theme === "dark" ? "light" : "dark";
      applyTheme();
      try {
        localStorage.setItem(storageKey, selectedTheme);
      } catch {
        // Keep the choice for this page.
      }
    });
  });
})();
