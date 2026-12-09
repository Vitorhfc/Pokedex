const Tags = (() => {
  function typeTag(type) {
    return `<span class="tp" style="--c:var(--t-${Text.escape(type)})">${Text.escape(TYPE_LABELS[type] || type)}</span>`;
  }

  function badges(pokemon) {
    let html = '';
    if (pokemon.disponibilidade === 'troca') html += '<span class="bd troca">TROCA</span>';
    if (pokemon.disponibilidade === 'evento') html += '<span class="bd troca">EVENTO</span>';
    if (pokemon.grupo === 'leafgreen' && pokemon.categoria === 'leafgreen') html += '<span class="bd lg">LEAFGREEN</span>';
    if (pokemon.exclusivoFireRed) html += '<span class="bd fr">EXCL. FR</span>';
    return html;
  }

  const all = (pokemon) => pokemon.tipos.map(typeTag).join('') + badges(pokemon);

  function sprite(pokemon, modifier) {
    const image = pokemon.imagem ? `<img src="${Text.escape(pokemon.imagem)}" alt="" loading="lazy" width="64" height="64">` : '';
    return `<span class="sprite ${modifier}${pokemon.imagem ? '' : ' sprite--empty'}">${image}</span>`;
  }

  return { all, sprite };
})();
