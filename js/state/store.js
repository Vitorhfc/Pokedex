const Store = (() => {
  let pokemons = [];
  let index = new Map();
  let synced = false;
  const listeners = new Set();

  function subscribe(listener) {
    listeners.add(listener);
  }

  function notify() {
    listeners.forEach((listener) => listener());
  }

  function setPokemons(list) {
    pokemons = list;
    synced = false;
    index = new Map(list.map((pokemon) => [pokemon.numero, pokemon]));
  }

  const all = () => pokemons;
  const byNumber = (numero) => index.get(numero);
  const isSynced = () => synced;

  // Aplica captura (e imagem, se houver) do armazenamento escolhido
  function applyProgress(rows) {
    let matched = 0;

    rows.forEach((row) => {
      const pokemon = index.get(row.numero);
      if (!pokemon) return;
      pokemon.imagem = row.imagem || Sprites.fallback(pokemon.numero, pokemon.nome);
      pokemon.capturado = row.capturado;
      pokemon.capturadoSalvo = row.capturado;
      matched += 1;
    });

    if (!matched) throw new Error('Nenhum Pokémon reconhecido no progresso carregado.');
    synced = true;
    notify();
  }

  function markCaptured(numeros, value) {
    numeros.forEach((numero) => {
      const pokemon = index.get(numero);
      if (pokemon) pokemon.capturado = value;
    });
    notify();
  }

  return { subscribe, notify, setPokemons, all, byNumber, isSynced, applyProgress, markCaptured };
})();
