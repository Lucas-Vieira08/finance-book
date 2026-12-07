# 📋 Checklist de Funcionalidades

## RA1 — Utilizar Frameworks CSS para estilização de elementos HTML e criação de layouts responsivos

- [x] **ID 01** — Prototipa interfaces adaptáveis para mobile e desktop. _(Concluído na Entrega 1.)_
- [x] **ID 02** — Implementa layout responsivo com Framework CSS utilizando Flexbox ou Grid. _(Evidenciado pelo uso do Bootstrap e de layout responsivo.)_
- [x] **ID 03** — Implementa layout responsivo com CSS puro utilizando Flexbox ou Grid Layout. _(Evidenciado por Flexbox e Grid em `assets/css`.)_
- [x] **ID 04** — Utiliza componentes prontos de um Framework CSS e componentes JavaScript do framework. _(Evidenciado por componentes Bootstrap e pelo bundle JavaScript.)_
- [x] **ID 05** — Utiliza unidades relativas para criação de layouts fluidos. _(Evidenciado por unidades `rem`, `%`, `vw` e `clamp()`.)_
- [x] **ID 06** — Aplica um Design System consistente. _(Evidenciado por `tokens.css` e `docs/design.md`.)_
- **ID 07 — Não aplicável** — Utiliza Sass/SCSS com variáveis, mixins e funções. _(O projeto utiliza CSS puro, sem Sass.)_
- [x] **ID 08** — Aplica tipografia responsiva ou fluida. _(Evidenciado por `clamp()` em `tokens.css`.)_
- [x] **ID 09** — Utiliza técnicas de responsividade de imagens com CSS. _(Evidenciado por `max-width`, `object-fit` e `aspect-ratio`.)_
- [x] **ID 10** — Otimiza imagens utilizando formatos modernos e carregamento adaptativo. _(Evidenciado por imagens WebP e `srcset`/`sizes`.)_

## RA2 — Realizar tratamento de formulários e aplicar validações customizadas no lado cliente

- [x] **ID 11** — Implementa validação HTML nativa. _(Evidenciado por `required`, `type`, `pattern`, `minlength`, `maxlength` e `ValidityState`.)_
- [x] **ID 12** — Utiliza expressões regulares (REGEX). _(Evidenciado por padrões de nome, e-mail, senha, descrição e ticker em `validation.js`.)_
- [x] **ID 13** — Utiliza elementos de seleção em formulários. _(Evidenciado por `select` de categoria/tipo e `radio` de forma de pagamento.)_
- [x] **ID 14** — Utiliza Web Storage para persistência local. _(Evidenciado por `sessionStorage` para sessão e `localStorage` para filtros/último ticker.)_

## RA3 — Aplicar ferramentas para otimização do processo de desenvolvimento web

- [x] **ID 15** — Configura ambiente com Node.js e NPM.
- [x] **ID 16** — Utiliza boas práticas de versionamento com Git/GitHub. _(Evidenciado por commits e pela tag `entrega-2`; publicação dos links públicos permanece pendente.)_
- [x] **ID 17** — Mantém README.md padronizado. _(Atualizado com instruções, tecnologias, API, escopo e limitações da Entrega 3.)_
- [x] **ID 18** — Organiza os arquivos de forma modular. _(Evidenciado por `assets/js/core`, `services`, `ui` e `pages`.)_
- [x] **ID 19** — Configura linters e formatadores. _(Evidenciado por `eslint.config.js`, `.prettierrc.json`, `.stylelintrc.json` e pelos scripts `lint` e `format` em `package.json`.)_

## RA4 — Aplicar bibliotecas de funções e componentes em JavaScript

- [x] **ID 20** — Utiliza jQuery para manipulação do DOM e interatividade. _(Evidenciado por `assets/js/ui/tables.js`, `assets/js/ui/table-search.js` e pelos módulos de páginas.)_
- [x] **ID 21** — Integra e configura um plugin jQuery relevante. _(Evidenciado pelo jQuery Mask Plugin em `assets/js/ui/masks.js`.)_

## RA5 — Efetuar requisições assíncronas para APIs

- [x] **ID 22** — Realiza requisições assíncronas para API fake para persistência dos dados. _(Evidenciado por `POST /gastos`, `POST /investimentos` e `POST /usuarios`.)_
- [x] **ID 23** — Realiza requisições assíncronas para API fake para exibição dos dados. _(Evidenciado por listagens, filtros e dashboard com `GET` no JSON Server.)_
- [x] **ID 24** — Realiza requisições assíncronas para uma API pública de cotações de ativos, exibindo os dados e tratando possíveis erros. _(Evidenciado pela integração com a brapi.dev em `services/quotes.js`.)_

---

## 📎 Evidências (Entrega 2)

> A tag `entrega-2` está no histórico local e no remoto. Os links públicos de publicação das páginas permanecem pendentes; nenhum link fictício foi inserido.

### ID 01 — Prototipação de interfaces adaptáveis

- **Arquivo e linhas:** `README.md:29-33`; `docs/design.md:1-5`.
- **Evidência:** seção de prototipação com o link do protótipo inicial no Stitch, registrado na Entrega 1.
- **Link público (tag `entrega-2`):** pendente.

### ID 02 — Layout responsivo com Framework CSS

- **Arquivo e linhas:** `index.html:64-65`; `index.html:175-176`.
- **Evidência:** uso do grid responsivo do Bootstrap com classes `row`, `col-lg-6`, `row-cols-1` e `row-cols-md-2`.
- **Link público (tag `entrega-2`):** pendente.

### ID 03 — Layout responsivo com CSS puro

- **Arquivo e linhas:** `assets/css/layout.css:41-46`; `assets/css/layout.css:304-306`; `assets/css/pages.css:47-49`.
- **Evidência:** layout construído com Flexbox (`display: flex`) e Grid (`display: grid`, `grid-template-columns`) em CSS puro.
- **Link público (tag `entrega-2`):** pendente.

### ID 04 — Componentes do Framework CSS e JavaScript

- **Arquivo e linhas:** `index.html:11`; `gastos.html:69`; `gastos.html:159-177`; `gastos.html:183`.
- **Evidência:** inclusão do CSS do Bootstrap, botão com `data-bs-toggle`, modal do Bootstrap e inclusão do bundle JavaScript do framework.
- **Link público (tag `entrega-2`):** pendente.

### ID 05 — Unidades relativas em layouts fluidos

- **Arquivo e linhas:** `assets/css/tokens.css:26-44`; `assets/css/pages.css:5-9`.
- **Evidência:** uso de `rem`, `vw`, `clamp()` e `width: 100%` para espaçamentos, tipografia e imagens fluidas.
- **Link público (tag `entrega-2`):** pendente.

### ID 06 — Design System consistente

- **Arquivo e linhas:** `assets/css/tokens.css:1-44`; `docs/design.md:1-30`.
- **Evidência:** tokens de cores, espaçamento, tipografia e bordas definidos em CSS, acompanhados da documentação do Design System.
- **Link público (tag `entrega-2`):** pendente.

### ID 07 — Sass/SCSS

- **Arquivo e linhas:** não aplicável — não há arquivos `.sass` ou `.scss` no repositório.
- **Evidência:** requisito não aplicável, pois a estilização é feita em CSS puro (`assets/css/*.css`). Não há evidência de uso de Sass.
- **Link público (tag `entrega-2`):** não aplicável.

### ID 08 — Tipografia responsiva ou fluida

- **Arquivo e linhas:** `assets/css/tokens.css:37-44`; `assets/css/pages.css:16-18`.
- **Evidência:** definição de `--fb-font-display: clamp(2rem, 4vw, 3rem)` e uso do token de tipografia no título principal.
- **Link público (tag `entrega-2`):** pendente.

### ID 09 — Responsividade de imagens com CSS

- **Arquivo e linhas:** `assets/css/base.css:58-61`; `assets/css/pages.css:5-10`.
- **Evidência:** imagens com `max-width: 100%`, `height: auto`, `width: 100%`, `aspect-ratio` e `object-fit`.
- **Link público (tag `entrega-2`):** pendente.

### ID 10 — Formatos modernos e carregamento adaptativo

- **Arquivo e linhas:** `index.html:82-90`.
- **Evidência:** imagens em WebP com `srcset` e `sizes` para carregamento adaptativo, além de `width`, `height` e `loading`.
- **Link público (tag `entrega-2`):** pendente.

### ID 15 — Ambiente Node.js e NPM

- **Evidência principal (configuração e dependências):** `package.json:1-36` — registra os metadados do projeto, scripts e dependências.
- **Evidências complementares:**
  - `package-lock.json:182-183` — Bootstrap 5.3.8.
  - `package-lock.json:854-855` — gh-pages 6.3.0.
  - `package-lock.json:1079-1080` — jQuery 4.0.0.
  - `package-lock.json:2006-2007` — uuid 14.0.2.
  - `.gitignore:1-2` — exclui `node_modules` e `.env` do versionamento.
- **Evidência de execução:** Node.js e NPM foram instalados e utilizados desde o início do projeto. O vídeo da entrega demonstrará o ambiente pelo terminal com `node -v`, `npm -v` e `npm ls`.
- **Link público (tag `entrega-2`):** pendente.

### ID 16 — Versionamento com Git/GitHub

- **Arquivo e linhas:** `.gitignore:1-2`.
- **Evidência de organização:** `.gitignore` exclui `node_modules` e `.env` do versionamento.
- **Evidência complementar:** histórico Git com o commit `58d55a7` (`feat: implementa estrutura visual da entrega 2`) e a tag `entrega-2`, publicada também no remoto.
- **Pendências:** publicação/links públicos das páginas no GitHub Pages.
- **Link público (tag `entrega-2`):** pendente.

---

## 📎 Evidências (Entrega 3)

> Implementação validada localmente com JSON Server na porta 3000 e Chrome headless. Os links públicos continuam pendentes de publicação.

### ID 11 — Validação HTML nativa

- **Arquivo e linhas:** `gasto-form.html:87-128`; `investimento-form.html:87-113`; `assets/js/core/validation.js:96-120`; `assets/js/core/validation.js:176-229`.
- **Evidência:** formulários usam `required`, `type="email"`, `type="date"`, `pattern`, `minlength`, `maxlength` e validação via `ValidityState`.
- **Verificação:** envio vazio do formulário de gasto exibiu quatro mensagens obrigatórias e manteve o formulário na página.

### ID 12 — Expressões regulares

- **Arquivo e linhas:** `assets/js/core/validation.js:1-8`; `assets/js/core/validation.js:139-146`; `investimento-form.html:87`.
- **Evidência:** padrões para nome, e-mail, senha, descrição e ticker; o formulário de investimento também usa `pattern="[A-Z]{4}[0-9]{1,2}"`.
- **Verificação:** o campo de e-mail e o ticker são validados antes do envio; o ticker é normalizado para maiúsculas.

### ID 13 — Elementos de seleção

- **Arquivo e linhas:** `gasto-form.html:97`; `gasto-form.html:116-137`; `investimento-form.html:92`; `gastos.html:89`.
- **Evidência:** `select` para categoria, tipo e filtro; `radio` para forma de pagamento; `checkbox` para recorrência.
- **Verificação:** o formulário de gasto exige uma categoria e uma forma de pagamento; o filtro de categoria altera a listagem.

### ID 14 — Web Storage

- **Arquivo e linhas:** `assets/js/core/session.js:5-21`; `assets/js/core/storage.js:3-26`.
- **Evidência:** `sessionStorage` armazena a sessão simulada; `localStorage` persiste filtros de gastos e o último ticker consultado.
- **Verificação:** login cria a sessão, logout a remove e os filtros permanecem após recarregar a página.

### ID 17 — README padronizado

- **Arquivo e linhas:** `README.md:13-25`; `README.md:49-82`; `README.md:94-147`; `README.md:164-189`.
- **Evidência:** README atualizado com escopo da Entrega 3, tecnologias, API pública, instruções de execução, scripts, API fake, organização do JavaScript e limitações.

### ID 18 — Organização modular

- **Arquivo e linhas:** `docs/architecture.md:207-266`; `README.md:164-176`.
- **Evidência:** separação em `core`, `services`, `ui` e `pages`, com um módulo de entrada por página HTML.

### ID 20 — jQuery para DOM e interatividade

- **Arquivo e linhas:** `assets/js/ui/tables.js:42-104`; `assets/js/ui/table-search.js:7-82`; `assets/js/pages/dashboard.js:10-106`; `assets/js/pages/gastos.js:17-58`; `assets/js/pages/investimentos.js:18-61`.
- **Evidência:** criação de linhas, tabelas, gráfico de categorias, atualização dos cards do dashboard e busca instantânea nas listas com jQuery.

### ID 21 — Plugin jQuery

- **Arquivo e linhas:** `assets/js/ui/masks.js:1-15`; `gasto-form.html:92`; `investimento-form.html:103-108`; `assets/vendor/jquery-mask/jquery.mask.min.js`.
- **Evidência:** jQuery Mask Plugin aplica máscaras de moeda e quantidade nos campos `data-mask`.
- **Verificação:** em Chrome headless, `$.fn.mask` foi carregado e os campos de moeda/quantidade receberam máscara.

### ID 22 — Requisições assíncronas para persistência

- **Arquivo e linhas:** `assets/js/core/api.js:56-61`; `assets/js/services/gastos.js:25-26`; `assets/js/services/investimentos.js:11-12`; `assets/js/services/auth.js:23-37`.
- **Evidência:** `POST` para `/gastos`, `/investimentos` e `/usuarios` com JSON Server.
- **Verificação:** cadastro criou um usuário, e os formulários criaram um gasto e um investimento; os registros foram confirmados por `GET` na API.

### ID 23 — Requisições assíncronas para exibição

- **Arquivo e linhas:** `assets/js/services/gastos.js:3-22`; `assets/js/services/investimentos.js:3-9`; `assets/js/pages/dashboard.js:86-98`; `assets/js/pages/gastos.js:47-51`.
- **Evidência:** listagens, filtros e dashboard consomem `GET /gastos` e `GET /investimentos` filtrados por `usuarioId`.
- **Verificação:** dashboard exibiu `R$ 1.625,90` em gastos, `R$ 7.264,00` investidos e `2` ativos; a listagem exibiu três gastos e dois investimentos.

### ID 24 — API pública de cotações

- **Arquivo e linhas:** `assets/js/services/quotes.js:4-47`; `assets/js/pages/investimentos.js:66-88`; `investimentos.html:122`.
- **Evidência:** requisição assíncrona à brapi.dev com validação de ticker, exibição de ativo, nome, preço e variação, além de tratamento de erro de rede, resposta inválida, ativo não encontrado e limite de consultas.
- **Verificação:** consulta de `PETR4` retornou ativo, preço e variação; tickers sem cobertura gratuita recebem mensagem orientativa. Os preços variam conforme o mercado.

### Verificação funcional geral

- `node --check` passou em todos os arquivos de `assets/js`.
- JSON Server respondeu com `usuarios=1`, `gastos=3` e `investimentos=2` após a restauração dos dados de demonstração.
- A página `dashboard.html` sem sessão redireciona para `login.html`.
- O fluxo de login, listagens, filtros, formulários e cotação foi executado em Chrome headless.
- O cadastro e os `POST` de gastos/investimentos foram testados e os dados de demonstração foram restaurados ao final.
