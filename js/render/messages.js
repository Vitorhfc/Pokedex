const Messages = (() => ({
  loading: () => '<p>Carregando Pokémon da planilha…</p>',
  error: (message) => `<p>${Text.escape(message)}</p><button class="link" type="button" data-retry>Tentar novamente</button>`,
  needsSetup: () => '<p>Informe a URL do Web App do Google Sheets nas configurações.</p><button class="link" type="button" data-open-settings>Abrir configurações</button>',
  empty: () => '<div class="empty">Nenhum Pokémon encontrado com esses filtros.</div>',
}))();
