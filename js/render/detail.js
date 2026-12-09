const DetailView = (() => {
  function chain(steps, currentNumero) {
    return steps.map((item) => item.type === 'pokemon'
      ? `<button data-i="${item.pokemon.numero}" class="${item.pokemon.numero === currentNumero ? 'cur' : ''}">${Text.escape(item.pokemon.nome)}</button>`
      : `<span>${Text.escape(item.text)}</span>`).join('');
  }

  const row = (term, definition, className = '') =>
    `<div><dt>${term}</dt><dd${className ? ` class="${className}"` : ''}>${definition}</dd></div>`;

  function category(pokemon) {
    let text = Text.escape(GROUP_LABELS[pokemon.grupo]);
    if (pokemon.disponibilidade === 'troca') text += ' · exige troca com outro jogo';
    if (pokemon.disponibilidade === 'evento') text += ' · fora do alcance no FireRed';
    return text;
  }

  function render(pokemon, { steps, familyDone }) {
    const on = pokemon.capturado;
    const hasFamily = pokemon.familia.length > 1;

    return `<header>
        ${Tags.sprite(pokemon, 'sprite--detail')}
        <div>
          <span class="no">${pokemon.codigo}</span>
          <h3>${Text.escape(pokemon.nome)}</h3>
          <div class="tags">${Tags.all(pokemon)}</div>
        </div>
        <button class="x" data-close aria-label="Fechar">×</button>
      </header>
      <dl class="dl">
        ${row('Como obter', Text.escape(pokemon.comoObter))}
        ${row('Categoria', category(pokemon))}
        ${hasFamily ? row('Cadeia de evolução', chain(steps, pokemon.numero), 'evo') : ''}
        ${pokemon.nota ? row('Observação', Text.escape(pokemon.nota)) : ''}
        ${pokemon.exclusivoFireRed ? row('Versão', 'Exclusivo do FireRed. Para ter na LeafGreen, é preciso trocar.') : ''}
      </dl>
      <div class="acts">
        <button class="btn ${on ? 'on' : 'pri'}" data-tog="${pokemon.numero}">${on ? 'Registrado ✓ (desmarcar)' : 'Marcar como registrado'}</button>
        ${hasFamily ? `<button class="btn" data-fam="${pokemon.numero}">${familyDone ? 'Desmarcar família' : 'Marcar família toda'}</button>` : ''}
      </div>`;
  }

  return { render };
})();
