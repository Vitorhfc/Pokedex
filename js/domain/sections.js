const Sections = (() => {
  function byNumber(list) {
    return NUMBER_RANGES.map((range) => ({
      titulo: range.titulo,
      descricao: '',
      items: list.filter((pokemon) => pokemon.numero >= range.de && pokemon.numero <= range.ate),
    }));
  }

  function byMethod(list) {
    return GROUP_ORDER.map((group) => ({
      titulo: GROUP_LABELS[group],
      descricao: GROUP_DESCRIPTIONS[group],
      items: list.filter((pokemon) => pokemon.grupo === group),
    }));
  }

  return { byNumber, byMethod };
})();
