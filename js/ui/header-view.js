const HeaderView = (() => {
  function render() {
    const { captured, total } = Stats.compute(Store.all());
    Elements.count.textContent = captured;
    Elements.progressFill.style.width = `${(captured / total) * 100}%`;
    Elements.progress.setAttribute('aria-valuenow', captured);
  }

  return { render };
})();
