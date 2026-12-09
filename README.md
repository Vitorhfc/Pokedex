# Dex Checklist FireRed

Checklist da Pokédex de Kanto (151) para Pokémon FireRed. O progresso e os sprites vêm de uma planilha do Google Sheets, acessada por um Web App do Google Apps Script.

## Como executar

Abra o `index.html` no navegador ou rode `npx serve .` nesta pasta. Também funciona no GitHub Pages.

## Onde o progresso é salvo

Clique em ⚙ no cabeçalho para escolher:

| Modo | Como funciona |
| --- | --- |
| **Neste navegador** (padrão) | Usa o `localStorage` (chave `dex-firered-v1`, formato `{ "caught": [1, 4, 7], "t": 0 }`). Funciona sem internet e sem configurar nada. Os sprites vêm do repositório PokeAPI/sprites. |
| **Google Sheets** | Lê e grava pela planilha via Google Apps Script e usa os sprites da coluna `URL_IMAGEM`. |

- A URL do Web App é informada na tela de configurações e fica só no `localStorage` de quem usa. **Nenhuma URL ou segredo vai para o repositório.**
- O `localStorage` é por navegador e aparelho. Em ⚙ há **Exportar** e **Importar** para fazer backup do progresso.
- Se o navegador bloquear o armazenamento (modo privado, disco cheio), o app avisa e desfaz a marcação.
- Limpar os dados do site apaga o progresso do modo navegador. Faça backup antes.

## Estrutura

```
index.html
css/
  base/        tokens, tema escuro, reset
  layout/      área segura, container, cabeçalho
  components/  um arquivo por componente (card, chips, dialog, ...)
js/
  config.js    configurações fixas (URL padrão opcional)
  utils/       texto e área de transferência
  data/        catálogo dos 151 Pokémon (por faixa), rótulos e faixas de número
  domain/      cadeia evolutiva, modelo, seções e estatísticas
  api/         http, mapeamento da planilha e operações da API
  state/       store, filtros, URL da planilha e fila de captura
  render/      funções que geram HTML (card, seção, detalhe, ...)
  ui/          elementos do DOM, views, eventos e ações do rodapé
  app.js       inicialização e carregamento
```

## Planilha

No modo Google Sheets:

- `GET` retorna os Pokémon; daqui são usados `numero` (ex.: `#001`), `imagem` e `capturado`.
- `POST` com `{ "numero": "#001", "capturado": true }` grava a captura.
- Local, método de obtenção, tipos e evoluções ficam em `js/data/`, não na planilha.

O `Code.gs` do Apps Script não faz parte desta pasta; use o do projeto original.

## Adicionar ou corrigir um Pokémon

Edite a linha correspondente em `js/data/pokemon-*.js`.


## Imagens dos Pokémon

Os sprites locais estão em `assets/pokemon/` e são carregados automaticamente nos cartões e detalhes. O projeto não precisa consultar a PokeAPI para exibir as imagens. Se o modo Google Sheets fornecer uma URL na coluna de imagem, ela continua tendo prioridade; caso contrário, o sprite local é usado.
