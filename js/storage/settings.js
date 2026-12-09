// Preferências do usuário: onde salvar o progresso e a URL do Web App.
const Settings = (() => {
  const DEFAULTS = { mode: 'local', apiUrl: '' };

  function get() {
    try {
      return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(CONFIG.SETTINGS_KEY) || '{}') };
    } catch (error) {
      return { ...DEFAULTS };
    }
  }

  // Lança erro se o navegador bloquear o armazenamento
  function save(values) {
    localStorage.setItem(CONFIG.SETTINGS_KEY, JSON.stringify({ ...get(), ...values }));
  }

  const isValidUrl = (url) => /^https:\/\/\S+$/.test(url);

  return { get, save, isValidUrl };
})();
