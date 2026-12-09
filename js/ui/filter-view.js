const FilterView = (() => {
  function render() {
    const { status, group, grouping } = Filters.get();

    Elements.statusFilter.querySelectorAll('[data-v]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.v === status));
    });
    Elements.chips.innerHTML = ChipsView.render(Store.all(), group);
    Elements.modeToggle.textContent = grouping === 'number' ? 'Agrupar por método de obtenção' : 'Agrupar por número';
  }

  return { render };
})();
