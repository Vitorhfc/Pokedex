// Sprites locais incluídos no projeto. Não depende de API nem de internet.
const Sprites = (() => {
  function slug(nome) {
    const especiais = { 'Nidoran♀': 'nidoran-f', 'Nidoran♂': 'nidoran-m', 'Mr. Mime': 'mr-mime' };
    return especiais[nome] || String(nome)
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  }
  const fallback = (_numero, nome) => `assets/pokemon/${slug(nome)}.png`;
  return { fallback };
})();
