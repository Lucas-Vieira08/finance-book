# Mapa da Entrega 3

> Os links abaixo usam `blob/entrega-3/` e só funcionam **depois** de criar e enviar a tag `entrega-3`. Se o código mudar depois da tag, as linhas mudam: refaça o mapa. Abra cada trecho antes de entregar.

Site no ar: https://lucas-vieira08.github.io/finance-book/

Tag: https://github.com/Lucas-Vieira08/finance-book/tree/entrega-3

Base dos links: `https://github.com/Lucas-Vieira08/finance-book/blob/entrega-3/`

## RA2 — Formulários e armazenamento local

**ID 11** — validação nativa com mensagens de erro e de sucesso

- HTML: <https://github.com/Lucas-Vieira08/finance-book/blob/entrega-3/gasto-form.html#L88-L129>
- JS (mensagens por `ValidityState`): <https://github.com/Lucas-Vieira08/finance-book/blob/entrega-3/assets/js/core/validation.js#L91-L117>
- JS (mensagem de sucesso e de erro): <https://github.com/Lucas-Vieira08/finance-book/blob/entrega-3/assets/js/pages/gasto-form.js#L66-L69>

**ID 12** — expressões regulares

- Padrões: <https://github.com/Lucas-Vieira08/finance-book/blob/entrega-3/assets/js/core/validation.js#L1-L7>
- Uso do `.test()`: <https://github.com/Lucas-Vieira08/finance-book/blob/entrega-3/assets/js/core/validation.js#L140-L143>
- Regra do ativo por tipo (ticker x nome livre): <https://github.com/Lucas-Vieira08/finance-book/blob/entrega-3/assets/js/pages/investimento-form.js#L22-L55> e <https://github.com/Lucas-Vieira08/finance-book/blob/entrega-3/assets/js/pages/investimento-form.js#L109-L121>
- `pattern` no HTML: <https://github.com/Lucas-Vieira08/finance-book/blob/entrega-3/investimento-form.html#L94>

**ID 13** — select, radio e checkbox chegando ao objeto gravado

- Select: <https://github.com/Lucas-Vieira08/finance-book/blob/entrega-3/gasto-form.html#L118-L124>
- Radio: <https://github.com/Lucas-Vieira08/finance-book/blob/entrega-3/gasto-form.html#L133-L167>
- Checkbox: <https://github.com/Lucas-Vieira08/finance-book/blob/entrega-3/gasto-form.html#L171-L175>
- Valores no objeto do `POST`: <https://github.com/Lucas-Vieira08/finance-book/blob/entrega-3/assets/js/pages/gasto-form.js#L56-L65>

**ID 14** — leitura e escrita no Web Storage

- `localStorage` (escrita e leitura): <https://github.com/Lucas-Vieira08/finance-book/blob/entrega-3/assets/js/core/storage.js#L3-L26>
- `sessionStorage` (sessão): <https://github.com/Lucas-Vieira08/finance-book/blob/entrega-3/assets/js/core/session.js#L3-L25>
- Filtros lidos ao abrir a página: <https://github.com/Lucas-Vieira08/finance-book/blob/entrega-3/assets/js/pages/gastos.js#L23-L28>

## RA3 — Ferramentas

**ID 17** — README com checklist e instruções

- Link do site no ar: <https://github.com/Lucas-Vieira08/finance-book/blob/entrega-3/README.md#L85-L90>
- Instruções de execução: <https://github.com/Lucas-Vieira08/finance-book/blob/entrega-3/README.md#L93-L149>
- Checklist: <https://github.com/Lucas-Vieira08/finance-book/blob/entrega-3/README.md#L152-L167>

**ID 18** — organização modular

- Pastas `core`, `services`, `ui`, `pages`: <https://github.com/Lucas-Vieira08/finance-book/tree/entrega-3/assets/js>
- Descrição no README: <https://github.com/Lucas-Vieira08/finance-book/blob/entrega-3/README.md#L185-L198>

## RA4 — Bibliotecas JavaScript

**ID 20** — jQuery

- Animação (`fadeIn`): <https://github.com/Lucas-Vieira08/finance-book/blob/entrega-3/assets/js/ui/feedback.js#L10-L13>
- Eventos e busca: <https://github.com/Lucas-Vieira08/finance-book/blob/entrega-3/assets/js/ui/table-search.js#L7-L82>
- Linhas montadas no DOM: <https://github.com/Lucas-Vieira08/finance-book/blob/entrega-3/assets/js/ui/tables.js#L42-L104>

**ID 21** — plugin jQuery Mask

- Configuração: <https://github.com/Lucas-Vieira08/finance-book/blob/entrega-3/assets/js/ui/masks.js#L1-L15>
- Campo com `data-mask` e script do plugin: <https://github.com/Lucas-Vieira08/finance-book/blob/entrega-3/gasto-form.html#L111>, <https://github.com/Lucas-Vieira08/finance-book/blob/entrega-3/gasto-form.html#L205-L206>

## RA5 — Requisições assíncronas

**ID 22** — `POST` no JSON Server

- `fetch` com `method: 'POST'`: <https://github.com/Lucas-Vieira08/finance-book/blob/entrega-3/assets/js/core/api.js#L56-L61>
- Serviço: <https://github.com/Lucas-Vieira08/finance-book/blob/entrega-3/assets/js/services/gastos.js#L25-L27>
- Chamada no envio do formulário: <https://github.com/Lucas-Vieira08/finance-book/blob/entrega-3/assets/js/pages/gasto-form.js#L56-L67>

**ID 23** — listagem vinda da API

- Serviço com filtros: <https://github.com/Lucas-Vieira08/finance-book/blob/entrega-3/assets/js/services/gastos.js#L3-L22>
- Cards/linhas montados com a resposta: <https://github.com/Lucas-Vieira08/finance-book/blob/entrega-3/assets/js/pages/gastos.js#L55-L56>

**ID 24** — API pública brapi.dev com tratamento de erro

- `fetch`, `response.ok` e erros: <https://github.com/Lucas-Vieira08/finance-book/blob/entrega-3/assets/js/services/quotes.js#L4-L47>
- Chamada com `try/catch/finally`: <https://github.com/Lucas-Vieira08/finance-book/blob/entrega-3/assets/js/pages/investimentos.js#L85-L94>
- Cotação no formulário (calcula a quantidade a partir do valor): <https://github.com/Lucas-Vieira08/finance-book/blob/entrega-3/assets/js/pages/investimento-form.js#L59-L100>

## Ainda não cobertos nesta entrega (voltam na 4ª avaliação)

**ID 19** — linters e formatadores: `eslint.config.js`, `.prettierrc.json`, `.stylelintrc.json` e scripts em `package.json#L12-L16`.
