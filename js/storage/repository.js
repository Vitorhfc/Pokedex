// Ponto único de acesso ao armazenamento. A interface não sabe se os dados
// estão no navegador ou na planilha; só chama load() e save().
const Repository = (() => {
  const isSheet = () => Settings.get().mode === 'sheet';
  const label = () => (isSheet() ? 'Google Sheets' : 'este navegador');

  async function load() {
    if (isSheet()) return PokedexApi.listPokemons();

    const saved = new Set(LocalProgress.numbers());
    return Store.all().map((pokemon) => ({ numero: pokemon.numero, imagem: '', capturado: saved.has(pokemon.numero) }));
  }

  async function save(pokemon, value) {
    if (isSheet()) return PokedexApi.setCaptured(pokemon.codigo, value);
    return LocalProgress.set(pokemon.numero, value);
  }

  return { isSheet, label, load, save };
})();
