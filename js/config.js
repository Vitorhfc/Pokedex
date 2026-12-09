// Nenhum segredo aqui: a URL da planilha é informada na tela de configurações
// e fica salva só no navegador de quem usa (ver js/storage/settings.js).
const CONFIG = Object.freeze({
  STORAGE_KEY: 'dex-firered-v1',
  SETTINGS_KEY: 'dex-firered-settings',
  TOAST_MS: 2200,
  SPRITE_URL: (numero) => `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-iii/firered-leafgreen/${numero}.png`,
});
