const Store = (() => {

  //#region Estado
  const state = {
    pokemons: [],
    search: '',
    type: '',
    status: 'all',
  };

  function setPokemons(pokemons) {
    state.pokemons = pokemons;
  }

  function setFilter(name, value) {
    state[name] = value;
  }

  function clearFilters() {
    state.search = '';
    state.type = '';
    state.status = 'all';
  }

  function getFilters() {
    return { search: state.search, type: state.type, status: state.status };
  }
  //#endregion

  //#region Consultas
  function byNumber(numero) {
    return state.pokemons.find((pokemon) => pokemon.numero === numero);
  }

  function types() {
    const all = state.pokemons.flatMap((pokemon) => pokemon.tipos);
    return [...new Set(all)].sort((a, b) => a.localeCompare(b));
  }

  function stats() {
    const captured = state.pokemons.filter((pokemon) => pokemon.capturado).length;
    return { total: state.pokemons.length, captured };
  }

  function matchesSearch(pokemon, search) {
    const term = search.trim().toLowerCase();
    return !term || pokemon.nome.toLowerCase().includes(term) || pokemon.numero.includes(term);
  }

  function matchesStatus(pokemon, status) {
    if (status === 'captured') return pokemon.capturado;
    if (status === 'missing') return !pokemon.capturado;
    return true;
  }

  function filtered() {
    return state.pokemons.filter((pokemon) =>
      matchesSearch(pokemon, state.search) &&
      matchesStatus(pokemon, state.status) &&
      (!state.type || pokemon.tipos.includes(state.type))
    );
  }
  //#endregion

  //#region Evolução
  function previousOf(numero) {
    return state.pokemons.filter((pokemon) => pokemon.evolucoes.includes(numero));
  }

  function findRoot(pokemon) {
    const visited = new Set();
    let root = pokemon;

    while (!visited.has(root.numero)) {
      visited.add(root.numero);
      const [previous] = previousOf(root.numero);
      if (!previous) break;
      root = previous;
    }

    return root;
  }

  function nextStage(stage) {
    const numbers = stage.flatMap((pokemon) => pokemon.evolucoes);
    return [...new Set(numbers)].map(byNumber).filter(Boolean);
  }

  function evolutionStages(numero) {
    const stages = [];
    const visited = new Set();
    let current = [findRoot(byNumber(numero))];

    while (current.length && !current.some((pokemon) => visited.has(pokemon.numero))) {
      current.forEach((pokemon) => visited.add(pokemon.numero));
      stages.push(current);
      current = nextStage(current);
    }

    return stages;
  }
  //#endregion

  return {
    setPokemons,
    setFilter,
    clearFilters,
    getFilters,
    byNumber,
    types,
    stats,
    filtered,
    evolutionStages,
  };
})();
