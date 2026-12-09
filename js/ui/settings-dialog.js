const SettingsDialog = (() => {
  const selectedMode = () => Elements.settingsForm.elements.mode.value;

  function showError(message) {
    Elements.settingsError.textContent = message;
    Elements.settingsError.hidden = !message;
  }

  function syncUrlField() {
    Elements.urlField.hidden = selectedMode() !== 'sheet';
  }

  function open() {
    const { mode, apiUrl } = Settings.get();
    Elements.settingsForm.elements.mode.value = mode;
    Elements.apiUrl.value = apiUrl;
    showError('');
    syncUrlField();
    if (!Elements.settings.open) Elements.settings.showModal();
  }

  function close() {
    Elements.settings.close();
  }

  function submit(event) {
    event.preventDefault();

    const mode = selectedMode();
    const apiUrl = Elements.apiUrl.value.trim();

    if (mode === 'sheet' && !Settings.isValidUrl(apiUrl)) {
      showError('Informe a URL do Web App (começa com https:// e termina em /exec).');
      return;
    }

    try {
      Settings.save({ mode, apiUrl });
    } catch (error) {
      showError('Não foi possível salvar: o navegador bloqueou o armazenamento local.');
      return;
    }

    close();
    Toast.show('Configurações salvas');
    App.reload();
  }

  async function importBackup(event) {
    const [file] = event.target.files;
    event.target.value = '';
    if (!file) return;

    try {
      const total = await Backup.importFile(file);
      Toast.show(`Backup importado: ${total} registrados`);
      if (!Repository.isSheet()) App.reload();
    } catch (error) {
      showError(error.message);
    }
  }

  function bind() {
    Elements.settingsForm.addEventListener('submit', submit);
    Elements.settingsForm.addEventListener('change', syncUrlField);
    Elements.settings.addEventListener('click', (event) => {
      if (event.target === Elements.settings || event.target.closest('[data-close-settings]')) close();
    });
    Elements.exportBackup.addEventListener('click', Backup.exportFile);
    Elements.importBackup.addEventListener('click', () => Elements.importFile.click());
    Elements.importFile.addEventListener('change', importBackup);
  }

  return { open, bind };
})();
