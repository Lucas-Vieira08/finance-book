# 📋 Checklist de Funcionalidades

Todos os itens foram concluídos, exceto o ID 10 (cumprido em parte) e o ID 07 (não aplicável). Evidências com arquivo e linhas na seção seguinte.

## RA1 — Utilizar Frameworks CSS para estilização de elementos HTML e criação de layouts responsivos

- [x] **ID 01** — Prototipa interfaces adaptáveis para mobile e desktop. _(Protótipo desenvolvido no Stitch.)_
- [x] **ID 02** — Implementa layout responsivo com Framework CSS utilizando Flexbox ou Grid. _(Grid e utilitários do Bootstrap.)_
- [x] **ID 03** — Implementa layout responsivo com CSS puro utilizando Flexbox ou Grid Layout. _(Flexbox e Grid em `assets/css`.)_
- [x] **ID 04** — Utiliza componentes prontos de um Framework CSS e componentes JavaScript do framework. _(Botão e modal do Bootstrap com o bundle JavaScript.)_
- [x] **ID 05** — Utiliza unidades relativas para criação de layouts fluidos. _(`rem`, `%`, `vw` e `clamp()`.)_
- [x] **ID 06** — Aplica um Design System consistente. _(`tokens.css` e `docs/design.md`.)_
- **ID 07 — Não aplicável** — Utiliza Sass/SCSS com variáveis, mixins e funções. _(O projeto utiliza CSS puro, sem Sass.)_
- [x] **ID 08** — Aplica tipografia responsiva ou fluida. _(`clamp()` em `tokens.css`.)_
- [x] **ID 09** — Utiliza técnicas de responsividade de imagens com CSS. _(`max-width`, `object-fit` e `aspect-ratio`.)_
- [ ] **ID 10** — Otimiza imagens utilizando formatos modernos e carregamento adaptativo. _(Parcial: WebP e `srcset`/`sizes` na imagem principal; sem `loading="lazy"`, pois não há imagem fora da primeira tela.)_

## RA2 — Realizar tratamento de formulários e aplicar validações customizadas no lado cliente

- [x] **ID 11** — Implementa validação HTML nativa. _(`required`, `type`, `pattern`, `minlength`, `maxlength` e `ValidityState`.)_
- [x] **ID 12** — Utiliza expressões regulares (REGEX). _(Padrões de nome, e-mail, senha, descrição e ticker em `validation.js`.)_
- [x] **ID 13** — Utiliza elementos de seleção em formulários. _(`select` de categoria/tipo, `radio` de forma de pagamento e `checkbox` de recorrência.)_
- [x] **ID 14** — Utiliza Web Storage para persistência local. _(`sessionStorage` para a sessão e `localStorage` para filtros e último ticker.)_

## RA3 — Aplicar ferramentas para otimização do processo de desenvolvimento web

- [x] **ID 15** — Configura ambiente com Node.js e NPM.
- [x] **ID 16** — Utiliza boas práticas de versionamento com Git/GitHub. _(Commits semânticos e tags `entrega-2` e `entrega-3`.)_
- [x] **ID 17** — Mantém README.md padronizado.
- [x] **ID 18** — Organiza os arquivos de forma modular. _(`assets/js/core`, `services`, `ui` e `pages`.)_
- [x] **ID 19** — Configura linters e formatadores. _(ESLint, Stylelint e Prettier.)_

## RA4 — Aplicar bibliotecas de funções e componentes em JavaScript

- [x] **ID 20** — Utiliza jQuery para manipulação do DOM e interatividade.
- [x] **ID 21** — Integra e configura um plugin jQuery relevante. _(jQuery Mask Plugin.)_

## RA5 — Efetuar requisições assíncronas para APIs

- [x] **ID 22** — Realiza requisições assíncronas para API fake para persistência dos dados.
- [x] **ID 23** — Realiza requisições assíncronas para API fake para exibição dos dados.
- [x] **ID 24** — Realiza requisições assíncronas para uma API pública de cotações de ativos, exibindo os dados e tratando possíveis erros.

---

## 📎 Evidências

> Site publicado em <https://lucas-vieira08.github.io/finance-book/>. Tags no repositório: `entrega-2` e `entrega-3`. As linhas abaixo foram conferidas contra os arquivos da versão final.

### RA1 — Frameworks CSS e layout responsivo

#### ID 01 — Prototipação de interfaces adaptáveis

- **Arquivo e linhas:** `README.md:29-34`; `docs/design.md:1-7`.
- **Evidência:** seção de prototipação com o link do protótipo no Stitch.

#### ID 02 — Layout responsivo com Framework CSS

- **Arquivo e linhas:** `index.html:66-67`; `index.html:178`.
- **Evidência:** grid responsivo do Bootstrap com as classes `row`, `col-lg-6`, `row-cols-1` e `row-cols-md-2`.

#### ID 03 — Layout responsivo com CSS puro

- **Arquivo e linhas:** `assets/css/layout.css:41-46`; `assets/css/layout.css:305`; `assets/css/pages.css:48-49`.
- **Evidência:** layout em Flexbox (`display: flex`) e Grid (`display: grid`, `grid-template-columns`) escritos em CSS puro.

#### ID 04 — Componentes do Framework CSS e JavaScript

- **Arquivo e linhas:** `gastos.html:12`; `gastos.html:71`; `gastos.html:177-199`; `gastos.html:202`.
- **Evidência:** CSS do Bootstrap, botão com `data-bs-toggle="modal"`, modal do Bootstrap e bundle JavaScript do framework, carregado apenas nesta página porque só ela usa componentes JavaScript do Bootstrap.

#### ID 05 — Unidades relativas em layouts fluidos

- **Arquivo e linhas:** `assets/css/tokens.css:26-40`; `assets/css/pages.css:5-9`.
- **Evidência:** `rem`, `clamp()`, `vw` e `width: 100%` em espaçamentos, tipografia e imagens.

#### ID 06 — Design System consistente

- **Arquivo e linhas:** `assets/css/tokens.css:1-44`; `docs/design.md:10-30`.
- **Evidência:** tokens de cores, espaçamento, tipografia e bordas em CSS, com a documentação do Design System.

#### ID 07 — Sass/SCSS

- **Arquivo e linhas:** não aplicável — não há arquivos `.sass` ou `.scss` no repositório.
- **Evidência:** a estilização é feita em CSS puro (`assets/css/*.css`).

#### ID 08 — Tipografia responsiva ou fluida

- **Arquivo e linhas:** `assets/css/tokens.css:40`; `assets/css/pages.css:16-18`.
- **Evidência:** `--fb-font-display: clamp(2rem, 4vw, 3rem)` usado no título principal.

#### ID 09 — Responsividade de imagens com CSS

- **Arquivo e linhas:** `assets/css/base.css:58-61`; `assets/css/pages.css:5-10`.
- **Evidência:** `max-width: 100%`, `height: auto`, `width: 100%`, `aspect-ratio` e `object-fit`.

#### ID 10 — Formatos modernos e carregamento adaptativo

- **Arquivo e linhas:** `index.html:83-98`.
- **Evidência (parcial):** a imagem principal está em WebP, com `srcset`, `sizes`, `width` e `height` explícitos, e usa `loading="eager"` por estar no topo da página. O item **não foi cumprido por completo**: o projeto tem uma única imagem e nenhuma fica fora da primeira tela, então não há uso de `loading="lazy"`.

### RA2 — Formulários e validação

#### ID 11 — Validação HTML nativa

- **Arquivo e linhas:** `gasto-form.html:88-129`; `investimento-form.html:86-100`; `assets/js/core/validation.js:91-117`; `assets/js/pages/gasto-form.js:66-69`.
- **Evidência:** formulários com `required`, `type="date"`, `minlength`, `maxlength` e `pattern`; `getNativeMessage` converte o `ValidityState` em mensagem própria por campo; o envio mostra mensagem de sucesso ou de erro.

#### ID 12 — Expressões regulares

- **Arquivo e linhas:** `assets/js/core/validation.js:1-7`; `assets/js/core/validation.js:140-143`; `investimento-form.html:94`; `assets/js/pages/investimento-form.js:23-57`; `assets/js/pages/investimento-form.js:112-123`.
- **Evidência:** padrões para nome, e-mail, senha, descrição e ticker. O ativo do investimento usa ticker (`PETR4`, `HGLG11`) em ações e fundos e nome livre em renda fixa e criptomoedas.

#### ID 13 — Elementos de seleção

- **Arquivo e linhas:** `gasto-form.html:118-124`; `gasto-form.html:133-167`; `gasto-form.html:171-175`; `investimento-form.html:103-109`; `assets/js/pages/gasto-form.js:56-65`.
- **Evidência:** `select` de categoria e tipo, `radio` de forma de pagamento e `checkbox` de recorrência; os valores chegam ao objeto enviado no `POST`.

#### ID 14 — Web Storage

- **Arquivo e linhas:** `assets/js/core/session.js:3-25`; `assets/js/core/storage.js:3-26`; `assets/js/pages/gastos.js:23-28`.
- **Evidência:** `sessionStorage` guarda a sessão simulada; `localStorage` persiste os filtros de gastos e o último ticker, lidos ao abrir a página.

### RA3 — Ferramentas de desenvolvimento

#### ID 15 — Ambiente Node.js e NPM

- **Arquivo e linhas:** `package.json:1-45`; `package-lock.json:711-713` (Bootstrap); `package-lock.json:2087-2089` (jQuery); `package-lock.json:2093` (jQuery Mask); `package-lock.json:1801-1803` (gh-pages); `.gitignore:1-2`.
- **Evidência:** metadados, scripts e dependências registrados no `package.json`; `node_modules` e `.env` fora do versionamento.

#### ID 16 — Versionamento com Git/GitHub

- **Arquivo e linhas:** `.gitignore:1-2`.
- **Evidência:** histórico Git com commits semânticos (por exemplo `58d55a7`, `feat: implementa estrutura visual da entrega 2`) e as tags `entrega-2` e `entrega-3`, publicadas no remoto. Site no GitHub Pages: <https://lucas-vieira08.github.io/finance-book/>.

#### ID 17 — README padronizado

- **Arquivo e linhas:** `README.md:98-104`; `README.md:106-163`; `README.md:165-194`.
- **Evidência:** link do site publicado, instruções de execução com o JSON Server e checklist de funcionalidades.

#### ID 18 — Organização modular

- **Arquivo e linhas:** `docs/architecture.md:209-270`; `README.md:209-221`.
- **Evidência:** separação em `core`, `services`, `ui` e `pages`, com um módulo de entrada por página HTML.

#### ID 19 — Linters e formatadores

- **Arquivo e linhas:** `eslint.config.js:1-23`; `.stylelintrc.json:1-16`; `.prettierrc.json:1-20`; `package.json:12-16`.
- **Evidência:** ESLint, Stylelint e Prettier configurados e disponíveis pelos scripts `lint`, `format` e `format:check`.

### RA4 — Bibliotecas JavaScript

#### ID 20 — jQuery para DOM e interatividade

- **Arquivo e linhas:** `assets/js/ui/feedback.js:10-13`; `assets/js/ui/table-search.js:7-82`; `assets/js/ui/tables.js:42-104`; `assets/js/pages/dashboard.js:96-110`.
- **Evidência:** animação `fadeIn` nos alertas, busca instantânea por evento, criação de linhas de tabela e atualização dos cards do dashboard com jQuery.

#### ID 21 — Plugin jQuery

- **Arquivo e linhas:** `assets/js/ui/masks.js:1-15`; `gasto-form.html:111`; `gasto-form.html:205-206`.
- **Evidência:** jQuery Mask Plugin aplica máscaras de moeda e quantidade nos campos `data-mask`, carregado de `assets/vendor/jquery-mask/`.

### RA5 — Requisições assíncronas

#### ID 22 — Requisições assíncronas para persistência

- **Arquivo e linhas:** `assets/js/core/api.js:56-61`; `assets/js/services/gastos.js:25-27`; `assets/js/pages/gasto-form.js:56-67`.
- **Evidência:** `fetch` com `method: 'POST'` para `/gastos`, `/investimentos` e `/usuarios` no JSON Server.

#### ID 23 — Requisições assíncronas para exibição

- **Arquivo e linhas:** `assets/js/services/gastos.js:3-22`; `assets/js/pages/gastos.js:54-58`.
- **Evidência:** listagens, filtros e dashboard consomem `GET` no JSON Server filtrado por `usuarioId`, e a tabela é montada a partir da resposta.

#### ID 24 — API pública de cotações

- **Arquivo e linhas:** `assets/js/services/quotes.js:4-47`; `assets/js/pages/investimentos.js:85-94`; `assets/js/pages/investimento-form.js:59-103`.
- **Evidência:** requisição à brapi.dev com `response.ok`, `try/catch/finally` e mensagens para rede, resposta inválida, ativo sem cobertura e limite de consultas. No cadastro, a cotação calcula o valor investido a partir da quantidade de cotas informada.

### Verificação funcional

- ESLint, Stylelint e Prettier passam.
- Fluxos testados no navegador com o JSON Server: login e logout, rota protegida, cadastro, gasto, investimento nos quatro tipos, filtros, busca, dashboard e cotação, além de API local e brapi fora do ar.
