const Filters = (() => {
  const state = { search: '', status: 'all', group: 'all', grouping: 'number' };

  const get = () => ({ ...state });

  function set(name, value) {
    state[name] = value;
    Store.notify();
  }

  function matchesSearch(pokemon) {
    const term = Text.normalize(state.search.trim());
    if (!term) return true;

    const digits = term.replace(/^#/, '');
    return Text.normalize(pokemon.nome).includes(term)
      || String(pokemon.numero) === digits.replace(/^0+/, '')
      || Text.pad(pokemon.numero).includes(digits);
  }

  function matches(pokemon) {
    if (state.status === 'missing' && pokemon.capturado) return false;
    if (state.status === 'captured' && !pokemon.capturado) return false;
    if (state.group !== 'all' && pokemon.grupo !== state.group) return false;
    return matchesSearch(pokemon);
  }

  const apply = (list) => list.filter(matches);

  return { get, set, apply };
})();
