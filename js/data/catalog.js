// Registro central: cada arquivo de js/data/pokemon-*.js adiciona sua faixa aqui.
const Catalog = (() => {
  const entries = [];

  function register(list) {
    entries.push(...list);
  }

  function all() {
    return entries.slice().sort((a, b) => a.numero - b.numero);
  }

  return { register, all };
})();
