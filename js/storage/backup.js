// Backup do progresso salvo no navegador (arquivo JSON).
const Backup = (() => {
  function exportFile() {
    const content = JSON.stringify({ caught: LocalProgress.numbers().sort((a, b) => a - b), t: Date.now() }, null, 2);
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([content], { type: 'application/json' }));
    link.download = 'dex-firered-backup.json';
    link.click();
    URL.revokeObjectURL(link.href);
  }

  async function importFile(file) {
    let data;
    try {
      data = JSON.parse(await file.text());
    } catch (error) {
      throw new Error('O arquivo não é um backup válido.');
    }

    if (!data || !Array.isArray(data.caught)) throw new Error('O arquivo não é um backup válido.');

    const valid = data.caught.map(Number).filter((n) => Number.isInteger(n) && n >= 1 && n <= 151);
    LocalProgress.replace(valid);
    return valid.length;
  }

  return { exportFile, importFile };
})();
