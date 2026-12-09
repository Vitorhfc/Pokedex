// Marca/desmarca capturas: atualiza a tela na hora e grava na planilha em fila,
// um Pokémon por vez. Se a gravação falhar, volta ao último valor salvo.
const Capture = (() => {
  const pending = new Map();
  let running = false;

  function set(numeros, value) {
    if (!Store.isSynced()) {
      Toast.show('O progresso ainda não foi carregado.');
      return false;
    }

    const changed = numeros.filter((numero) => {
      const pokemon = Store.byNumber(numero);
      return pokemon && pokemon.capturado !== value;
    });

    if (changed.length) {
      Store.markCaptured(changed, value);
      changed.forEach((numero) => pending.set(numero, value));
      flush();
    }
    return true;
  }

  function toggle(numero) {
    return set([numero], !Store.byNumber(numero).capturado);
  }

  function toggleFamily(numero) {
    const family = Store.byNumber(numero).familia;
    const allCaptured = family.every((n) => Store.byNumber(n).capturado);
    return set(family, !allCaptured);
  }

  async function flush() {
    if (running) return;
    running = true;

    let failures = 0;
    let lastError = null;

    while (pending.size) {
      const [numero, value] = pending.entries().next().value;
      pending.delete(numero);

      const pokemon = Store.byNumber(numero);
      if (pokemon.capturadoSalvo === value) continue;

      SaveStatus.saving(pending.size + 1);

      try {
        await Repository.save(pokemon, value);
        pokemon.capturadoSalvo = value;
      } catch (error) {
        failures += 1;
        lastError = error;
        if (!pending.has(numero)) Store.markCaptured([numero], pokemon.capturadoSalvo);
      }
    }

    running = false;

    if (failures) {
      const message = `Não foi possível salvar ${failures} alteração(ões) em ${Repository.label()}: ${lastError.message}`;
      SaveStatus.failed(message);
      Toast.show(message);
    } else {
      SaveStatus.saved();
    }
  }

  return { set, toggle, toggleFamily };
})();
