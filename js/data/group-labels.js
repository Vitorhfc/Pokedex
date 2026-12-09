const GROUP_ORDER = Object.freeze([
  'iniciais', 'selvagem', 'evolucao', 'evolucao-troca', 'troca-jogo',
  'presente', 'game-corner', 'fossil', 'lendario', 'leafgreen', 'inalcancavel',
]);

const GROUP_LABELS = Object.freeze({
  'iniciais': 'Iniciais',
  'selvagem': 'Capturar na natureza',
  'evolucao': 'Evoluir',
  'evolucao-troca': 'Evoluir por troca',
  'troca-jogo': 'Troca dentro do jogo',
  'presente': 'Presentes e prêmios',
  'game-corner': 'Game Corner',
  'fossil': 'Fósseis',
  'lendario': 'Lendários',
  'leafgreen': 'Só LeafGreen',
  'inalcancavel': 'Fora do alcance',
});

const GROUP_DESCRIPTIONS = Object.freeze({
  'iniciais': 'Escolha um com o Prof. Oak. Os outros dois você só consegue por troca.',
  'selvagem': 'Basta capturar o primeiro estágio e evoluir. Pescar e surfar contam.',
  'evolucao': 'Aparecem ao evoluir outro Pokémon por nível ou pedra.',
  'evolucao-troca': 'Evoluem somente ao serem trocados com outro jogo.',
  'troca-jogo': 'NPCs que pedem um Pokémon específico em troca.',
  'presente': 'Ganhos em cidades e eventos fixos.',
  'game-corner': '',
  'fossil': 'Revividos em Cinnabar Island.',
  'lendario': 'Encontros únicos. Salve antes de enfrentar.',
  'leafgreen': 'Não aparecem selvagens no FireRed. Exigem troca com LeafGreen.',
  'inalcancavel': 'Não dá para obter em partida normal.',
});
