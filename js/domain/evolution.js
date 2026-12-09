// Funções puras sobre a cadeia evolutiva. `lookup(numero)` devolve o Pokémon.
const Evolution = (() => {
  function rootOf(pokemon, lookup) {
    let current = pokemon;
    while (current.evolucaoDe) current = lookup(current.evolucaoDe);
    return current;
  }

  function hasStage(pokemon, lookup, predicate) {
    for (let current = pokemon; current; current = current.evolucaoDe ? lookup(current.evolucaoDe) : null) {
      if (predicate(current)) return true;
    }
    return false;
  }

  function familyOf(pokemon, lookup) {
    const numbers = [];
    (function walk(current) {
      numbers.push(current.numero);
      current.proximas.forEach((numero) => walk(lookup(numero)));
    })(rootOf(pokemon, lookup));
    return numbers;
  }

  // Lista linear para exibição: Pokémon e passos ("→ Nv. 16", "ou → Pedra Fogo")
  function steps(root, lookup) {
    const items = [];
    (function walk(current) {
      items.push({ type: 'pokemon', pokemon: current });
      current.proximas.forEach((numero, index) => {
        const next = lookup(numero);
        items.push({ type: 'step', text: `${index ? ' ou ' : ''}→ ${next.metodo}` });
        walk(next);
      });
    })(root);
    return items;
  }

  return { rootOf, hasStage, familyOf, steps };
})();
