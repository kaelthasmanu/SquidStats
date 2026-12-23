/**
 * theme.js
 * Light / dark / system theme controller.
 *
 * Must be loaded synchronously in <head>, before any stylesheet, so the theme
 * class is on <html> before the first paint. The visual rules live in
 * css/theme.css; any element with `data-theme-value="light|dark|system"` acts
 * as a theme button.
 */
(function () {
  const STORAGE_KEY = "squidstats.theme";
  const PREFERENCES = ["light", "dark", "system"];
  const BROWSER_BAR_COLORS = { light: "#1e40af", dark: "#0b1120" };

  const root = document.documentElement;
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)");

  function readPreference() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return PREFERENCES.includes(stored) ? stored : "system";
    } catch (_) {
      return "system"; // storage blocked: follow the operating system
    }
  }

  let preference = readPreference();

  function isDark() {
    return preference === "dark" || (preference === "system" && systemDark.matches);
  }

  function syncControls() {
    document.querySelectorAll("[data-theme-value]").forEach(function (button) {
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.themeValue === preference)
      );
    });
  }

  function syncBrowserBar(theme) {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", BROWSER_BAR_COLORS[theme]);
  }

  function apply() {
    const theme = isDark() ? "dark" : "light";
    const changed = root.getAttribute("data-bs-theme") !== theme;

    // Suspend CSS transitions so every surface switches in the same frame.
    if (changed) root.classList.add("theme-switching");
    root.classList.toggle("dark", theme === "dark");
    root.setAttribute("data-bs-theme", theme); // Bootstrap (error page)
    root.setAttribute("data-theme-preference", preference);
    syncBrowserBar(theme);
    syncControls();

    if (changed) {
      window.dispatchEvent(
        new CustomEvent("squidstats:themechange", { detail: { theme: theme } })
      );
      setTimeout(function () {
        root.classList.remove("theme-switching");
      }, 50);
    }
  }

  function setPreference(value) {
    if (!PREFERENCES.includes(value)) return;
    preference = value;
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch (_) {
      // storage blocked: the choice still applies to the current page
    }
    apply();
  }

  window.SquidTheme = { isDark: isDark, setPreference: setPreference };

  apply();

  document.addEventListener("click", function (event) {
    const button = event.target.closest("[data-theme-value]");
    if (button) setPreference(button.dataset.themeValue);
  });

  // Follow the operating system while the preference is "system".
  systemDark.addEventListener("change", apply);

  // Keep other open tabs in sync.
  window.addEventListener("storage", function (event) {
    if (event.key !== STORAGE_KEY && event.key !== null) return;
    preference = readPreference();
    apply();
  });

  document.addEventListener("DOMContentLoaded", function () {
    syncBrowserBar(isDark() ? "dark" : "light");
    syncControls();
    // Make Tailwind `dark:` utilities follow the selected theme, not the OS.
    if (window.tailwind) {
      window.tailwind.config = Object.assign({}, window.tailwind.config, {
        darkMode: "class",
      });
    }
  });
})();
