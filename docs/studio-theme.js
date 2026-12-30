"use strict";
(() => {
  const key = "hv-color-mode";
  const buttons = [...document.querySelectorAll("[data-theme-choice]")];
  const meta = document.querySelector('meta[name="theme-color"]');
  const setTheme = (mode, save) => {
    mode = mode === "plum" ? "plum" : "green";
    document.documentElement.dataset.theme = mode;
    if (meta) meta.content = mode === "plum" ? "#211b26" : "#131e1b";
    buttons.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.themeChoice === mode)));
    if (save) try { localStorage.setItem(key, mode); } catch (_) { /* theme stays active for this visit */ }
  };
  setTheme(document.documentElement.dataset.theme, false);
  buttons.forEach(button => button.addEventListener("click", () => setTheme(button.dataset.themeChoice, true)));
  window.addEventListener("storage", event => {
    if (event.key === key) setTheme(event.newValue, false);
  });
})();
