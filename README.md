# Pokédex FireRed

Pokédex web para acompanhar a captura dos Pokémon de **Pokémon FireRed**, usando uma planilha do Google Sheets como banco de dados e o Google Apps Script como API.

**Acesse:** [pokedexfirered.netlify.app](https://pokedexfirered.netlify.app/)

## Funcionalidades

- Lista dos Pokémon com sprite, número, nome e tipos
- Busca por nome ou número
- Filtro por tipo e por status (Todos, Capturados, Faltam)
- Barra de progresso com o total de capturados
- Detalhe do Pokémon com cadeia evolutiva navegável
- Marcação de captura com salvamento direto na planilha
- Layout responsivo

## Tecnologias

- HTML, CSS e JavaScript puro
- Google Sheets
- Google Apps Script
- Netlify

## Estrutura

```
pokedex/
├── apps-script/
│   └── Code.gs
├── css/
│   └── styles.css
├── js/
│   ├── config.js
│   ├── api.js
│   ├── store.js
│   ├── render.js
│   └── app.js
└── index.html
```

| Arquivo | Responsabilidade |
| --- | --- |
| `Code.gs` | API do Apps Script: lê e atualiza a planilha |
| `config.js` | URL do Web App |
| `api.js` | Requisições e normalização dos dados |
| `store.js` | Estado, filtros e cadeia evolutiva |
| `render.js` | Geração do HTML dos componentes |
| `app.js` | Eventos e orquestração |

## Planilha

A aba deve se chamar `PokemonFireRed`, com o cabeçalho na linha 2 e os dados a partir da linha 3.

| A | B | C | D | E | F | G | H |
| --- | --- | --- | --- | --- | --- | --- | --- |
| NUMERO | NOME | TIPO_1 | TIPO_2 | CADEIA EVOLUTIVA | URL_IMAGEM | IMAGEM | CAPTURADO |

- `CADEIA EVOLUTIVA`: número da próxima evolução (ex.: `#002`). Para várias evoluções, separe por vírgula.
- `IMAGEM`: fórmula `=IMAGE(F3)`, usada apenas na planilha.
- `CAPTURADO`: caixa de seleção (`TRUE` ou `FALSE`).

## Como executar

### 1. Configurar o Apps Script

1. Abra a planilha e vá em **Extensões > Apps Script**.
2. Cole o conteúdo de `apps-script/Code.gs`.
3. Clique em **Implantar > Nova implantação > App da Web**.
4. Defina **Executar como:** você e **Quem pode acessar:** qualquer pessoa.
5. Copie a URL gerada.

> Ao alterar o `Code.gs`, publique uma nova versão da implantação para que a URL use o código atualizado.

### 2. Configurar o front-end

Em `js/config.js`, informe a URL do Web App:

```js
const CONFIG = Object.freeze({
  API_URL: 'https://script.google.com/macros/s/SEU_ID/exec',
});
```

### 3. Abrir o projeto

Abra o `index.html` no navegador ou sirva a pasta com qualquer servidor estático:

```bash
npx serve .
```

## API

| Método | Descrição | Corpo |
| --- | --- | --- |
| `GET` | Retorna todos os Pokémon | - |
| `POST` | Atualiza o status de captura | `{ "numero": "#001", "capturado": true }` |

## Deploy

O front-end é estático e está publicado no Netlify. Basta apontar o site para a pasta do projeto, sem comando de build.

## Créditos

Sprites de [Pokémon Database](https://pokemondb.net/). Pokémon é marca registrada da Nintendo, Game Freak e Creatures Inc. Este é um projeto de fã, sem fins comerciais.
