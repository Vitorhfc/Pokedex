const Stats = (() => {
  function count(list) {
    return { got: list.filter((pokemon) => pokemon.capturado).length, total: list.length };
  }

  function compute(list) {
    const captured = list.filter((pokemon) => pokemon.capturado).length;

    return {
      total: list.length,
      captured,
      missing: list.length - captured,
      firered: count(list.filter((pokemon) => pokemon.disponibilidade === 'firered')),
      troca: count(list.filter((pokemon) => pokemon.disponibilidade === 'troca')),
    };
  }

  return { compute };
})();
