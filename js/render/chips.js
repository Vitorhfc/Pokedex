const ChipsView = (() => {
  const chip = (value, label, selected, count = '') =>
    `<button class="chip" data-g="${value}" aria-pressed="${value === selected}">${label}${count === '' ? '' : `<b>${count}</b>`}</button>`;

  function render(list, selected) {
    const groups = GROUP_ORDER
      .map((group) => ({ group, count: list.filter((pokemon) => pokemon.grupo === group).length }))
      .filter(({ count }) => count > 0)
      .map(({ group, count }) => chip(group, Text.escape(GROUP_LABELS[group]), selected, count));

    return [chip('all', 'Todos', selected), ...groups].join('');
  }

  return { render };
})();
