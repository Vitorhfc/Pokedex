const App = (() => {
  function render() {
    HeaderView.render();
    FilterView.render();
    StatsView.render();
    ListView.render();
    DetailDialog.refresh();
  }

  async function load() {
    if (Repository.isSheet() && !PokedexApi.isConfigured()) {
      Feedback.show(Messages.needsSetup());
      SaveStatus.offline();
      return;
    }

    SaveStatus.loading();
    if (Repository.isSheet()) Feedback.show(Messages.loading(), 'info');

    try {
      Store.applyProgress(await Repository.load());
      Feedback.hide();
      SaveStatus.synced();
    } catch (error) {
      Feedback.show(Messages.error(error.message));
      SaveStatus.offline();
    }
  }

  // Recomeça do zero com o armazenamento atual (após mudar configurações)
  function reload() {
    Store.setPokemons(PokemonModel.build(Catalog.all()));
    render();
    return load();
  }

  function init() {
    Store.setPokemons(PokemonModel.build(Catalog.all()));
    Store.subscribe(render);
    Events.bind();
    FooterActions.bind();
    SettingsDialog.bind();
    render();
    load();
  }

  return { init, load, reload };
})();

App.init();
