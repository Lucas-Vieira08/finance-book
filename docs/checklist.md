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

- **Arquivo e linhas:** `index.html:66-67`; `index.html:178`.
- **Evidência:** uso do grid responsivo do Bootstrap com classes `row`, `col-lg-6`, `row-cols-1` e `row-cols-md-2`.
- **Link público (tag `entrega-2`):** pendente.

### ID 03 — Layout responsivo com CSS puro

- **Arquivo e linhas:** `assets/css/layout.css:41-46`; `assets/css/layout.css:304-306`; `assets/css/pages.css:47-49`.
- **Evidência:** layout construído com Flexbox (`display: flex`) e Grid (`display: grid`, `grid-template-columns`) em CSS puro.
- **Link público (tag `entrega-2`):** pendente.

### ID 04 — Componentes do Framework CSS e JavaScript

- **Arquivo e linhas:** `index.html:12`; `gastos.html:71`; `gastos.html:177-197`; `gastos.html:202`.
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

- **Arquivo e linhas:** `index.html:83-98`.
- **Evidência:** imagens em WebP com `srcset` e `sizes` para carregamento adaptativo, além de `width`, `height` e `loading`.
- **Link público (tag `entrega-2`):** pendente.

### ID 15 — Ambiente Node.js e NPM

- **Evidência principal (configuração e dependências):** `package.json:1-46` — registra os metadados do projeto, scripts e dependências.
- **Evidências complementares:**
  - `package-lock.json:711-713` — Bootstrap 5.3.8.
  - `package-lock.json:1801-1803` — gh-pages 6.3.0.
  - `package-lock.json:2087-2089` — jQuery 4.0.0.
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

> Site publicado em <https://lucas-vieira08.github.io/finance-book/>. O mapa com os links por ID (formato `blob/entrega-3/`) está em [mapa-entrega-3.md](mapa-entrega-3.md); ele só abre depois que a tag `entrega-3` for criada. Todas as faixas abaixo foram conferidas contra os arquivos.

### ID 11 — Validação HTML nativa

- **Arquivo e linhas:** `gasto-form.html:88-129`; `investimento-form.html:86-100`; `assets/js/core/validation.js:91-117`; `assets/js/pages/gasto-form.js:66-69`.
- **Evidência:** formulários usam `required`, `type="date"`, `minlength`, `maxlength` e `pattern`; `getNativeMessage` converte o `ValidityState` em mensagem própria por campo; o envio mostra mensagem de sucesso ou de erro.
- **Verificação:** envio vazio do formulário de gasto exibiu as mensagens obrigatórias e manteve o formulário na página.

### ID 12 — Expressões regulares

- **Arquivo e linhas:** `assets/js/core/validation.js:1-7`; `assets/js/core/validation.js:140-143`; `investimento-form.html:94`; `assets/js/pages/investimento-form.js:22-55`; `assets/js/pages/investimento-form.js:109-121`.
- **Evidência:** padrões para nome, e-mail, senha, descrição e ticker; o ativo do investimento usa ticker (`PETR4`, `HGLG11`) para ações e fundos e nome livre para renda fixa e criptomoedas.
- **Verificação:** troca de tipo altera o `pattern` e a mensagem; "Bitcoin" é aceito em criptomoedas e recusado em ações.

### ID 13 — Elementos de seleção

- **Arquivo e linhas:** `gasto-form.html:118-124`; `gasto-form.html:133-167`; `gasto-form.html:171-175`; `investimento-form.html:103-109`; `assets/js/pages/gasto-form.js:56-65`.
- **Evidência:** `select` de categoria e tipo, `radio` de forma de pagamento e `checkbox` de recorrência; os valores chegam ao objeto enviado no `POST`.
- **Verificação:** o `POST` capturado leva `categoria`, `formaPagamento` e `recorrente: true`.

### ID 14 — Web Storage

- **Arquivo e linhas:** `assets/js/core/session.js:3-25`; `assets/js/core/storage.js:3-26`; `assets/js/pages/gastos.js:23-28`.
- **Evidência:** `sessionStorage` guarda a sessão simulada; `localStorage` persiste filtros de gastos e o último ticker, lidos ao abrir a página.
- **Verificação:** login cria a sessão, logout a remove e os filtros permanecem após recarregar.

### ID 17 — README padronizado

- **Arquivo e linhas:** `README.md:85-90`; `README.md:93-149`; `README.md:152-167`.
- **Evidência:** link do site publicado, instruções de execução com o JSON Server e checklist da Entrega 3. Pendente: capturas de tela.

### ID 18 — Organização modular

- **Arquivo e linhas:** `docs/architecture.md:207-266`; `README.md:185-198`.
- **Evidência:** separação em `core`, `services`, `ui` e `pages`, com um módulo de entrada por página HTML.

### ID 20 — jQuery para DOM e interatividade

- **Arquivo e linhas:** `assets/js/ui/feedback.js:10-13`; `assets/js/ui/table-search.js:7-82`; `assets/js/ui/tables.js:42-104`; `assets/js/pages/dashboard.js:96-110`.
- **Evidência:** animação `fadeIn` nos alertas, busca instantânea por evento, criação de linhas de tabela e atualização dos cards do dashboard com jQuery.

### ID 21 — Plugin jQuery

- **Arquivo e linhas:** `assets/js/ui/masks.js:1-15`; `gasto-form.html:111`; `gasto-form.html:205-206`.
- **Evidência:** jQuery Mask Plugin aplica máscaras de moeda e quantidade nos campos `data-mask`, carregado de `assets/vendor/jquery-mask/`.

### ID 22 — Requisições assíncronas para persistência

- **Arquivo e linhas:** `assets/js/core/api.js:56-61`; `assets/js/services/gastos.js:25-27`; `assets/js/pages/gasto-form.js:56-67`.
- **Evidência:** `fetch` com `method: 'POST'` para `/gastos`, `/investimentos` e `/usuarios` no JSON Server.

### ID 23 — Requisições assíncronas para exibição

- **Arquivo e linhas:** `assets/js/services/gastos.js:3-22`; `assets/js/pages/gastos.js:54-58`.
- **Evidência:** listagens, filtros e dashboard consomem `GET` no JSON Server filtrado por `usuarioId`, e a tabela é montada a partir da resposta.

### ID 24 — API pública de cotações

- **Arquivo e linhas:** `assets/js/services/quotes.js:4-47`; `assets/js/pages/investimentos.js:85-94`.
- **Evidência:** requisição à brapi.dev com `response.ok`, `try/catch/finally` e mensagens para rede, resposta inválida, ativo sem cobertura e limite de consultas.

### Verificação funcional geral

- ESLint, Stylelint e Prettier passam; `node --check` passa em todos os arquivos de `assets/js`.
- Fluxos testados no navegador com o JSON Server: login e logout, rota protegida, cadastro, gasto, investimento nos quatro tipos, filtros, busca, dashboard e cotação, além de API local e brapi fora do ar.
