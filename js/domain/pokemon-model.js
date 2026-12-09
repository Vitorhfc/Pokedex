// Transforma o catálogo bruto no modelo usado pela interface.
const PokemonModel = (() => {
  function create(entry) {
    return {
      local: '', metodo: '', nota: '', evolucaoDe: 0,
      ...entry,
      codigo: `#${Text.pad(entry.numero)}`,
      exclusivoFireRed: Boolean(entry.exclusivoFireRed),
      proximas: [],
      imagem: Sprites.fallback(entry.numero, entry.nome),
      capturado: false,
      capturadoSalvo: false,
    };
  }

  function derive(pokemon, lookup) {
    const root = Evolution.rootOf(pokemon, lookup);
    const needsTrade = root.categoria === 'leafgreen'
      || Evolution.hasStage(pokemon, lookup, (stage) => stage.categoria === 'evolucao-troca');

    pokemon.disponibilidade = root.categoria === 'inalcancavel' ? 'evento' : needsTrade ? 'troca' : 'firered';

    pokemon.grupo = pokemon.categoria;
    if (pokemon.categoria === 'evolucao' && pokemon.disponibilidade === 'troca' && root.categoria === 'leafgreen') pokemon.grupo = 'leafgreen';
    if (pokemon.categoria === 'evolucao' && root.categoria === 'inalcancavel') pokemon.grupo = 'inalcancavel';

    pokemon.familia = Evolution.familyOf(pokemon, lookup);
    pokemon.comoObter = pokemon.evolucaoDe
      ? `Evolua ${lookup(pokemon.evolucaoDe).nome} (${pokemon.metodo})`
      : pokemon.local;
  }

  function build(entries) {
    const list = entries.map(create);
    const index = new Map(list.map((pokemon) => [pokemon.numero, pokemon]));
    const lookup = (numero) => index.get(numero);

    list.forEach((pokemon) => {
      if (pokemon.evolucaoDe) lookup(pokemon.evolucaoDe).proximas.push(pokemon.numero);
    });
    list.forEach((pokemon) => derive(pokemon, lookup));

    return list;
  }

  return { build };
})();
