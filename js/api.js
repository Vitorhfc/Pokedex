const PokedexApi = (() => {

  //#region Requisição
  async function request(url, options) {
    const response = await fetch(url, options);
    if (!response.ok) throw new Error(`Falha na requisição (${response.status}).`);

    const data = await response.json();
    if (data.error) throw new Error(data.error);

    return data;
  }
  //#endregion

  //#region Normalização
  function parseEvolutions(raw) {
    return raw.split(/[\s,;/]+/).filter(Boolean);
  }

  function normalize(pokemon) {
    return {
      numero: pokemon.numero,
      nome: pokemon.nome,
      tipos: [pokemon.tipo1, pokemon.tipo2].filter(Boolean),
      evolucoes: parseEvolutions(pokemon.cadeiaEvolutiva),
      imagem: pokemon.imagem,
      capturado: pokemon.capturado,
    };
  }
  //#endregion

  //#region Operações
  function isConfigured() {
    return /^https:\/\//.test(CONFIG.API_URL);
  }

  async function listPokemons() {
    const data = await request(CONFIG.API_URL);
    return data.pokemons.map(normalize);
  }

  function setCaptured(numero, capturado) {
    return request(CONFIG.API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ numero, capturado }),
    });
  }
  //#endregion

  return { isConfigured, listPokemons, setCaptured };
})();
