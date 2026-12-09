const FooterActions = (() => {
  let armed = false;
  let timer;

  async function copyMissing() {
    const missing = Store.all().filter((pokemon) => !pokemon.capturado);
    const lines = missing.map((pokemon) => `${pokemon.codigo} ${pokemon.nome} — ${pokemon.comoObter}`);
    const copied = await Clipboard.copy(`Faltam (${missing.length}):\n${lines.join('\n')}`);
    Toast.show(copied ? 'Lista copiada' : 'Não foi possível copiar');
  }

  function disarm() {
    armed = false;
    clearTimeout(timer);
    Elements.reset.textContent = 'Zerar checklist';
    Elements.reset.classList.remove('pri');
    Elements.resetMessage.textContent = '';
  }

  // Exige dois toques para evitar apagar tudo sem querer
  function reset() {
    if (!armed) {
      armed = true;
      Elements.reset.textContent = 'Confirmar: apagar tudo';
      Elements.reset.classList.add('pri');
      Elements.resetMessage.textContent = 'Toque de novo para zerar.';
      timer = setTimeout(disarm, 4000);
      return;
    }

    disarm();
    const captured = Store.all().filter((pokemon) => pokemon.capturado).map((pokemon) => pokemon.numero);
    if (Capture.set(captured, false)) Toast.show('Checklist zerado');
  }

  function bind() {
    Elements.copyMissing.addEventListener('click', copyMissing);
    Elements.reset.addEventListener('click', reset);
  }

  return { bind };
})();
