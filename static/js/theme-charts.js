/**
 * theme-charts.js
 * Keeps Chart.js defaults in sync with the active theme.
 * Load right after chart.js and before any chart is created.
 */
(function () {
  if (!window.Chart || !window.SquidTheme) return;

  const defaults = Chart.defaults;
  const LIGHT = {
    text: defaults.color,
    grid: defaults.borderColor,
    arcBorder: defaults.elements.arc.borderColor,
    tooltipBackground: defaults.plugins.tooltip.backgroundColor,
    tooltipBorder: defaults.plugins.tooltip.borderColor,
    tooltipBorderWidth: defaults.plugins.tooltip.borderWidth,
  };
  const DARK = {
    text: "#a9b7cb",
    grid: "rgba(148, 163, 184, 0.14)",
    arcBorder: "#131c2e",
    tooltipBackground: "#070b15",
    tooltipBorder: "#3b4b67",
    tooltipBorderWidth: 1,
  };

  function currentPalette() {
    return SquidTheme.isDark() ? DARK : LIGHT;
  }

  // Chart.js copies the scale defaults into each chart when it is created.
  // Scriptable values are re-evaluated on every update, plain ones would keep
  // the colors of the theme that was active at creation time.
  function axisText() {
    return currentPalette().text;
  }

  defaults.scale.ticks.color = axisText;
  defaults.scale.title.color = axisText;
  defaults.scale.grid.color = function () {
    return currentPalette().grid;
  };
  defaults.plugins.legend.labels.color = axisText;

  function applyDefaults() {
    const palette = currentPalette();
    defaults.color = palette.text;
    defaults.borderColor = palette.grid;
    defaults.elements.arc.borderColor = palette.arcBorder;
    defaults.plugins.tooltip.backgroundColor = palette.tooltipBackground;
    defaults.plugins.tooltip.borderColor = palette.tooltipBorder;
    defaults.plugins.tooltip.borderWidth = palette.tooltipBorderWidth;
  }

  applyDefaults();

  window.addEventListener("squidstats:themechange", function () {
    applyDefaults();
    Object.values(Chart.instances).forEach(function (chart) {
      chart.update("none");
    });
  });
})();
