const PokedexApi = (() => {
  const url = () => Settings.get().apiUrl;

  function isConfigured() {
    return Settings.isValidUrl(url());
  }

  async function listPokemons() {
    const data = await Http.request(url());
    return data.pokemons.map(SheetMapper.normalize);
  }

  function setCaptured(codigo, capturado) {
    return Http.request(url(), {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ numero: codigo, capturado }),
    });
  }

  return { isConfigured, listPokemons, setCaptured };
})();
