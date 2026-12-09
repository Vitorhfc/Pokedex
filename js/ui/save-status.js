const SaveStatus = (() => {
  const set = (text) => { Elements.saveStatus.textContent = text; };

  return {
    loading: () => set(`Carregando de ${Repository.label()}…`),
    synced: () => set(`Progresso carregado de ${Repository.label()}`),
    saving: (remaining) => set(`Salvando em ${Repository.label()}…${remaining > 1 ? ` (${remaining} restantes)` : ''}`),
    saved: () => set(`Progresso salvo em ${Repository.label()}`),
    failed: (message) => set(message),
    offline: () => set('Progresso indisponível: nada será salvo até corrigir a configuração'),
  };
})();
