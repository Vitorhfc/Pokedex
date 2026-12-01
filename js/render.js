const Render = (() => {

  //#region Utilitários
  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function typeSlug(type) {
    return escapeHtml(type.toLowerCase());
  }
  //#endregion

  //#region Componentes
  function sprite(pokemon, className) {
    return `<img class="${className}" src="${escapeHtml(pokemon.imagem)}" alt="" loading="lazy" width="64" height="64">`;
  }

  function typeBadges(types) {
    return `<span class="types">${types
      .map((type) => `<span class="type" data-type="${typeSlug(type)}">${escapeHtml(type)}</span>`)
      .join('')}</span>`;
  }

  function ballButton(pokemon, className) {
    const label = pokemon.capturado
      ? `Desmarcar ${escapeHtml(pokemon.nome)} como capturado`
      : `Marcar ${escapeHtml(pokemon.nome)} como capturado`;

    return `<button class="${className} ball" type="button" data-toggle="${escapeHtml(pokemon.numero)}" aria-pressed="${pokemon.capturado}" aria-label="${label}"></button>`;
  }
  //#endregion

  //#region Cabeçalho
  function progress({ total, captured }) {
    const percent = total ? Math.round((captured / total) * 100) : 0;
    return {
      text: `${captured} de ${total} capturados`,
      percent,
    };
  }
  //#endregion

  //#region Filtros
  function typeFilter(types, selected) {
    return types
      .map((type) => `<button class="chip" type="button" data-type="${typeSlug(type)}" data-type-filter="${escapeHtml(type)}" aria-pressed="${type === selected}">${escapeHtml(type)}</button>`)
      .join('');
  }
  //#endregion

  //#region Lista
  function card(pokemon) {
    return `
      <li class="card" data-captured="${pokemon.capturado}">
        <button class="card__open" type="button" data-open="${escapeHtml(pokemon.numero)}">
          <span class="card__screen">${sprite(pokemon, 'card__sprite')}</span>
          <span class="card__number">${escapeHtml(pokemon.numero)}</span>
          <span class="card__name">${escapeHtml(pokemon.nome)}</span>
          ${typeBadges(pokemon.tipos)}
        </button>
        ${ballButton(pokemon, 'card__ball')}
      </li>`;
  }

  function grid(pokemons) {
    return pokemons.map(card).join('');
  }
  //#endregion

  //#region Detalhe
  function evolutionItem(pokemon, currentNumber) {
    const current = pokemon.numero === currentNumber ? ' aria-current="true"' : '';

    return `
      <li>
        <button class="evolution__item" type="button" data-open="${escapeHtml(pokemon.numero)}"${current}>
          ${sprite(pokemon, 'evolution__sprite')}
          <span class="evolution__name">${escapeHtml(pokemon.nome)}</span>
        </button>
      </li>`;
  }

  function evolution(stages, currentNumber) {
    if (stages.length < 2) return '<p class="detail__empty">Não possui evolução.</p>';

    return `<ol class="evolution">${stages
      .map((stage) => `<li class="evolution__stage"><ul class="evolution__list">${stage
        .map((pokemon) => evolutionItem(pokemon, currentNumber))
        .join('')}</ul></li>`)
      .join('')}</ol>`;
  }

  function detail(pokemon, stages) {
    const toggleLabel = pokemon.capturado ? 'Capturado' : 'Marcar como capturado';

    return `
      <div class="detail__screen">${sprite(pokemon, 'detail__sprite')}</div>
      <div class="detail__body">
        <p class="detail__number">${escapeHtml(pokemon.numero)}</p>
        <h2 class="detail__title" id="detail-title">${escapeHtml(pokemon.nome)}</h2>
        ${typeBadges(pokemon.tipos)}

        <h3 class="detail__heading">Evolução</h3>
        ${evolution(stages, pokemon.numero)}

        <button class="capture" type="button" data-toggle="${escapeHtml(pokemon.numero)}" aria-pressed="${pokemon.capturado}">
          <span class="ball ball--inline" aria-hidden="true"></span>
          ${toggleLabel}
        </button>
      </div>
      <form method="dialog">
        <button class="detail__close" aria-label="Fechar">×</button>
      </form>`;
  }
  //#endregion

  //#region Mensagens
  function loading() {
    return '<p>Carregando Pokémon…</p>';
  }

  function error(message) {
    return `<p>${escapeHtml(message)}</p><button class="feedback__action" type="button" data-retry>Tentar novamente</button>`;
  }

  function empty() {
    return '<p>Nenhum Pokémon encontrado com esses filtros.</p><button class="feedback__action" type="button" data-clear>Limpar filtros</button>';
  }
  //#endregion

  return { progress, typeFilter, grid, detail, loading, error, empty };
})();
