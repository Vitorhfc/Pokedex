const App = (() => {

  //#region Elementos
  const elements = {
    progressText: document.getElementById('progress-text'),
    progressBar: document.getElementById('progress-bar'),
    search: document.getElementById('search'),
    statusFilter: document.getElementById('status-filter'),
    typeFilter: document.getElementById('type-filter'),
    feedback: document.getElementById('feedback'),
    grid: document.getElementById('grid'),
    detail: document.getElementById('detail'),
  };

  const pending = new Set();
  let openedNumber = null;
  //#endregion

  //#region Feedback
  function showFeedback(html) {
    elements.feedback.innerHTML = html;
    elements.feedback.hidden = false;
  }

  function hideFeedback() {
    elements.feedback.hidden = true;
    elements.feedback.innerHTML = '';
  }
  //#endregion

  //#region Renderização
  function renderProgress() {
    const { text, percent } = Render.progress(Store.stats());
    elements.progressText.textContent = text;
    elements.progressBar.style.width = `${percent}%`;
  }

  function renderStatusFilter() {
    const { status } = Store.getFilters();
    elements.statusFilter.querySelectorAll('[data-status]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.status === status));
    });
  }

  function renderTypeFilter() {
    elements.typeFilter.innerHTML = Render.typeFilter(Store.types(), Store.getFilters().type);
  }

  function renderGrid() {
    const pokemons = Store.filtered();
    elements.grid.innerHTML = Render.grid(pokemons);

    if (pokemons.length) hideFeedback();
    else showFeedback(Render.empty());
  }

  function renderDetail() {
    if (!openedNumber) return;

    const pokemon = Store.byNumber(openedNumber);
    elements.detail.innerHTML = Render.detail(pokemon, Store.evolutionStages(openedNumber));
  }

  function renderAll() {
    renderProgress();
    renderStatusFilter();
    renderTypeFilter();
    renderGrid();
    renderDetail();
  }
  //#endregion

  //#region Detalhe
  function openDetail(numero) {
    openedNumber = numero;
    renderDetail();
    if (!elements.detail.open) elements.detail.showModal();
  }

  function closeDetail() {
    openedNumber = null;
  }
  //#endregion

  //#region Captura
  async function toggleCaptured(numero) {
    if (pending.has(numero)) return;

    const pokemon = Store.byNumber(numero);
    const next = !pokemon.capturado;

    pending.add(numero);
    pokemon.capturado = next;
    renderAll();

    try {
      await PokedexApi.setCaptured(numero, next);
    } catch (error) {
      pokemon.capturado = !next;
      renderAll();
      showFeedback(Render.error(`Não foi possível salvar ${pokemon.nome}: ${error.message}`));
    } finally {
      pending.delete(numero);
    }
  }
  //#endregion

  //#region Carregamento
  async function load() {
    if (!PokedexApi.isConfigured()) {
      showFeedback(Render.error('Defina a URL do Web App em js/config.js.'));
      return;
    }

    showFeedback(Render.loading());

    try {
      Store.setPokemons(await PokedexApi.listPokemons());
      hideFeedback();
      renderAll();
    } catch (error) {
      showFeedback(Render.error(error.message));
    }
  }
  //#endregion

  //#region Eventos
  function handleClick(event) {
    const target = event.target.closest('[data-open], [data-toggle], [data-retry], [data-clear]');
    if (!target) return;

    if (target.dataset.open) openDetail(target.dataset.open);
    else if (target.dataset.toggle) toggleCaptured(target.dataset.toggle);
    else if (target.hasAttribute('data-retry')) load();
    else clearFilters();
  }

  function clearFilters() {
    Store.clearFilters();
    elements.search.value = '';
    renderAll();
  }

  function handleSearch(event) {
    Store.setFilter('search', event.target.value);
    renderGrid();
  }

  function handleStatus(event) {
    const button = event.target.closest('[data-status]');
    if (!button) return;

    Store.setFilter('status', button.dataset.status);
    renderStatusFilter();
    renderGrid();
  }

  function handleType(event) {
    const button = event.target.closest('[data-type-filter]');
    if (!button) return;

    const type = button.dataset.typeFilter;
    Store.setFilter('type', Store.getFilters().type === type ? '' : type);
    renderTypeFilter();
    renderGrid();
  }

  function handleBackdrop(event) {
    if (event.target === elements.detail) elements.detail.close();
  }

  function bindEvents() {
    elements.search.addEventListener('input', handleSearch);
    elements.statusFilter.addEventListener('click', handleStatus);
    elements.typeFilter.addEventListener('click', handleType);
    elements.detail.addEventListener('click', handleBackdrop);
    elements.detail.addEventListener('close', closeDetail);
    document.addEventListener('click', handleClick);
  }
  //#endregion

  function init() {
    bindEvents();
    load();
  }

  return { init };
})();

App.init();
