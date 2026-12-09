const SectionView = (() => {
  function render(section, visible) {
    if (!visible.length) return '';

    const { items } = section;
    const got = items.filter((pokemon) => pokemon.capturado).length;
    const allOn = got === items.length;
    const numbers = items.map((pokemon) => pokemon.numero).join(',');

    return `<section class="grp">
      <div class="grp-h">
        <h2>${Text.escape(section.titulo)}</h2>
        <span class="n">${got}/${items.length}</span>
        <div class="bar slim"><i style="width:${(got / items.length) * 100}%"></i></div>
        <button class="link" data-all="${numbers}" data-mode="${allOn ? 'off' : 'on'}">${allOn ? 'Desmarcar seção' : 'Marcar seção'}</button>
      </div>
      ${section.descricao ? `<p class="grp-d">${Text.escape(section.descricao)}</p>` : ''}
      <div class="grid">${visible.map(CardView.render).join('')}</div>
    </section>`;
  }

  return { render };
})();
