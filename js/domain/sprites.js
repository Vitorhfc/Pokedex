// Sprite usado quando a planilha não informa imagem (ex.: modo navegador).
const Sprites = (() => {
  const fallback = (numero) => CONFIG.SPRITE_URL(numero);
  return { fallback };
})();
