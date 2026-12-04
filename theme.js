(() => {
  const root = document.documentElement;
  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
  const storageKey = "excel-learning-theme";
  let selectedTheme;
  let toggle;

  try {
    const savedTheme = localStorage.getItem(storageKey);
    if (savedTheme === "light" || savedTheme === "dark") selectedTheme = savedTheme;
  } catch {
    // The toggle still works if the browser blocks storage.
  }

  function applyTheme() {
    const theme = selectedTheme ?? (systemTheme.matches ? "dark" : "light");
    root.dataset.theme = theme;
    toggle?.setAttribute("aria-pressed", String(theme === "dark"));
  }

  // Set the theme before the stylesheet loads so a saved choice applies on first paint.
  applyTheme();
  systemTheme.addEventListener("change", applyTheme);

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
