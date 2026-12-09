// Progresso salvo no localStorage: { caught: [números], t: timestamp }.
const LocalProgress = (() => {
  function numbers() {
    try {
      const data = JSON.parse(localStorage.getItem(CONFIG.STORAGE_KEY) || 'null');
      if (!data || !Array.isArray(data.caught)) return [];
      return data.caught.map(Number).filter(Number.isInteger);
    } catch (error) {
      return [];
    }
  }

  // Lança erro se o armazenamento estiver cheio ou bloqueado
  function replace(list) {
    const unique = [...new Set(list)].sort((a, b) => a - b);
    localStorage.setItem(CONFIG.STORAGE_KEY, JSON.stringify({ caught: unique, t: Date.now() }));
  }

  function set(numero, value) {
    const current = new Set(numbers());
    if (value) current.add(numero);
    else current.delete(numero);
    replace([...current]);
  }

  return { numbers, replace, set };
})();
