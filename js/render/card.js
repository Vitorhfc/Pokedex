const CardView = (() => {
  function render(pokemon) {
    const on = pokemon.capturado;
    const nome = Text.escape(pokemon.nome);
    const label = `${nome}, número ${pokemon.numero}${on ? ', registrado' : ''}`;

    return `<article class="card${on ? ' on' : ''}">
      <button class="tog" data-n="${pokemon.numero}" aria-pressed="${on}" aria-label="${label}">
        ${Tags.sprite(pokemon, 'sprite--card')}
        <span class="no">${pokemon.codigo}</span>
        <span class="nm">${nome}</span>
        <span class="how">${Text.escape(pokemon.comoObter)}</span>
        <span class="tags">${Tags.all(pokemon)}</span>
      </button>
      <button class="info" data-i="${pokemon.numero}" aria-label="Detalhes de ${nome}">i</button>
    </article>`;
  }

  return { render };
})();
