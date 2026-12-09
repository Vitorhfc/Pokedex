const StatsView = (() => {
  function render() {
    Elements.panels.innerHTML = StatsPanels.render(Stats.compute(Store.all()));
  }

  return { render };
})();
