const StatsPanels = (() => {
  function panel(label, value, unit, hint) {
    return `<div class="stat"><div class="k">${label}</div><div class="v">${value} <small>${unit}</small></div><p>${hint}</p></div>`;
  }

  function render({ firered, troca, missing }) {
    const remaining = firered.total - firered.got;

    return panel('Só com FireRed', firered.got, `/ ${firered.total}`, 'Dá para registrar sem trocar com outro jogo.')
      + panel('Precisam de troca', troca.got, `/ ${troca.total}`, 'LeafGreen e evoluções por troca. Mew fica de fora.')
      + panel('Faltam', missing, missing === 0 ? 'Pokédex completa' : 'Pokémon',
        remaining === 0 ? 'Tudo do FireRed puro já foi feito.' : `${remaining} ainda dão só no FireRed.`);
  }

  return { render };
})();
