# FinanceBook — Livro Financeiro

## 👤 Identificação

**Aluno:** Lucas Vieira

**Projeto:** FinanceBook — Livro Financeiro

**Tema:** Organização financeira pessoal

---

## 📖 Descrição do Projeto

O **FinanceBook** é uma aplicação web responsiva desenvolvida para auxiliar na organização e no acompanhamento das finanças pessoais.

A aplicação permite que o usuário registre seus **gastos e investimentos**, visualize seus registros e acompanhe um resumo de sua situação financeira.

Na área de investimentos, a aplicação integra a **API pública brapi.dev** para consultar cotações atuais de tickers negociados na B3, complementando as informações da carteira do usuário.

O objetivo é centralizar informações financeiras pessoais em uma única aplicação, facilitando o controle dos gastos e o acompanhamento dos investimentos.

O FinanceBook possui caráter exclusivamente informativo e organizacional. A aplicação não realiza movimentações financeiras reais, pagamentos, transferências ou operações de compra e venda de ativos.

> **Escopo da Entrega 3:** esta entrega implementa o núcleo funcional da aplicação: cadastro e login simulados, criação e listagem de gastos e investimentos, filtros, dashboard, validação de formulários, persistência com JSON Server e consulta de cotações na brapi.dev. Edição e exclusão de registros permanecem fora do escopo desta entrega.

---

## 🎨 Prototipação

**Figma/Stitch:** O protótipo inicial foi desenvolvido no Stitch. Refinamentos específicos poderão ser realizados no Figma.\
**Protótipo inicial:** [Stitch](https://stitch.withgoogle.com/projects/18410765180009445588)

---

## 🎨 Design System

**Documento:** [design.md](/docs/design.md)

---

## 🧩 Framework CSS

**Framework:** Bootstrap 5.3.8

---

## 📦 Tecnologias e Dependências

As principais tecnologias do projeto são listadas abaixo. Esta é uma lista das principais tecnologias, não necessariamente todas as dependências do `package.json`.

- HTML5
- CSS puro (CSS3)
- JavaScript ES6+ com módulos nativos (ES Modules)
- Bootstrap 5.3.8
- jQuery 4.0.0 — manipulação do DOM, tabelas e eventos
- jQuery Mask Plugin 1.14.16 — máscaras de moeda e quantidade
- JSON Server 0.17.4 — API fake local e persistência em `db.json`
- API pública brapi.dev — cotações de ativos
- Web Storage — `sessionStorage` para a sessão simulada e `localStorage` para os filtros de gastos e o último ticker consultado
- Node.js
- NPM
- Git
- GitHub

As bibliotecas jQuery e jQuery Mask são servidas localmente em `assets/vendor/` para evitar dependência de CDN em tempo de execução.

---

## 🌐 API Pública

A aplicação integra a **brapi.dev**, uma API pública de cotações de ativos, para complementar as informações da carteira do usuário.

A consulta é feita de forma assíncrona na página de investimentos, sem token para os ativos de teste listados abaixo, utilizando a versão v2 da API. Ativos sem cobertura gratuita podem retornar erro de token. A cotação é exibida em tela e não é armazenada no banco de dados.

**API:** brapi.dev\
**Endpoint:** `GET https://brapi.dev/api/v2/stocks/quote?symbols={ATIVO}`\
**Ativos de teste sem token:** `PETR4`, `MGLU3`, `VALE3` e `ITUB4`\
**Integração:** implementada na Entrega 3

A aplicação valida o ticker antes da consulta e trata indisponibilidade, ativo não encontrado e falhas de rede com mensagens no formulário. No cadastro de ações e fundos, a cotação atual também calcula a quantidade a partir do valor investido.

---

## 🚀 Link para o projeto em produção

**GitHub Pages:** <https://lucas-vieira08.github.io/finance-book/>

> A publicação no GitHub Pages não executa o JSON Server; a versão funcional da aplicação depende da execução local da API fake (`localhost:3000`). Ao abrir o site publicado, o navegador pode pedir permissão para acessar a rede local: permita, para que o site fale com o JSON Server ligado no seu computador.

---

## ▶️ Instruções de Execução

Pré-requisitos: Node.js e NPM instalados.

1. Instale as dependências do projeto:

```bash
npm install
```

2. Inicie a API fake e o servidor estático na mesma porta, vinculados apenas ao loopback:

```bash
npm start
```

3. Acesse `http://localhost:3000`. A aplicação e a API são servidas pelo JSON Server.

> Os scripts usam `--host 127.0.0.1`; não exponha a porta 3000 na rede. O JSON Server serve a raiz do projeto e, por isso, `db.json` e o código-fonte ficam acessíveis localmente.

**Conta de demonstração:**

```text
E-mail: demo@financebook.local
Senha: demo1234
```

Também é possível criar uma nova conta pela tela de cadastro. A sessão é simulada e armazenada em `sessionStorage`; não há autenticação real.

### Scripts disponíveis

| Script           | Descrição                                                             |
| ---------------- | --------------------------------------------------------------------- |
| `npm start`      | Inicia o JSON Server com a API e os arquivos estáticos na porta 3000. |
| `npm run api`    | Inicia somente a API fake na porta 3000.                              |
| `npm run lint`   | Executa o ESLint (`lint:js`) e o Stylelint (`lint:css`).              |
| `npm run format` | Formata o projeto com o Prettier (`format:check` só verifica).        |

> Para o fluxo de demonstração, use `npm start`; ele já entrega os arquivos estáticos e a API.

### API fake

Os endpoints são fornecidos pelo JSON Server a partir de `db.json`:

- `GET /usuarios`
- `POST /usuarios`
- `GET /gastos`
- `POST /gastos`
- `GET /investimentos`
- `POST /investimentos`

Os dados iniciais de demonstração ficam em `db.json`. Novos registros criados pela aplicação são gravados nesse arquivo.

> **Atenção ao `db.json`:** o GitHub Pages publica o repositório inteiro, inclusive o `db.json`. Ele contém apenas a conta de demonstração; não faça commit do `db.json` depois de cadastros reais, pois ele ficaria público, com senhas em texto.

> **Limitações:** projeto acadêmico com sessão simulada, sem autenticação real, criptografia de senhas, controle de acesso no servidor ou edição/exclusão de registros. A aplicação deve ser executada localmente; o JSON Server serve a raiz do projeto e expõe `db.json` e os endpoints, por isso os scripts são vinculados a `127.0.0.1`. A publicação no GitHub Pages não fornece a API fake necessária.

---

## ✅ Checklist da Entrega 3

Itens implementados e que sei explicar. Evidências com arquivo e linhas em [docs/checklist.md](/docs/checklist.md).

- [x] **ID 11** — Validação HTML nativa, com mensagens de erro e de sucesso (`validation.js`, formulários HTML).
- [x] **ID 12** — Expressões regulares (`patterns` em `validation.js`).
- [x] **ID 13** — Checkbox, radio e select coletando dados que chegam ao objeto enviado ao `POST`.
- [x] **ID 14** — Leitura e escrita no Web Storage (`session.js`, `storage.js`).
- [x] **ID 17** — README padronizado, com este checklist.
- [x] **ID 18** — Arquivos organizados de forma modular (`assets/js/core`, `services`, `ui`, `pages`).
- [x] **ID 20** — jQuery manipulando o DOM, eventos e animação (`tables.js`, `table-search.js`, `feedback.js`).
- [x] **ID 21** — Plugin jQuery Mask (`masks.js`).
- [x] **ID 22** — `POST` para o JSON Server (`api.js`, `services/`).
- [x] **ID 23** — Listagens montadas com `GET` no JSON Server.
- [x] **ID 24** — API pública brapi.dev com `try/catch` e mensagens de erro (`quotes.js`).

---

## 🖥️ Telas da Aplicação

> **Pendente:** as capturas de tela das páginas ainda não foram adicionadas a este README.

Páginas HTML implementadas:

- `index.html` — página inicial
- `login.html` — login com sessão simulada
- `cadastro.html` — cadastro de usuário
- `dashboard.html` — dashboard com totais e gastos por categoria
- `gastos.html` — listagem e filtros de gastos
- `gasto-form.html` — formulário de gasto
- `investimentos.html` — carteira de investimentos e consulta de cotações
- `investimento-form.html` — formulário de investimento

## 📂 Organização do JavaScript

O código funcional é organizado em módulos ES:

```text
assets/js/
├── core/       # configuração, API, sessão, armazenamento, formatação e validação
├── services/   # autenticação, gastos, investimentos e cotações
├── ui/         # feedback, máscaras e tabelas com jQuery
└── pages/      # ponto de entrada de cada página
```

Cada página carrega seu próprio módulo com `type="module"`, mantendo as responsabilidades separadas e evitando código global compartilhado.

## ✅ Funcionalidades da Entrega 3

- Cadastro de usuário e login com sessão simulada.
- Proteção de páginas internas com redirecionamento para o login.
- Criação de gastos com descrição, valor, categoria, data, forma de pagamento e recorrência.
- Listagem de gastos do usuário autenticado com filtros por categoria e período.
- Criação e listagem de investimentos.
- Dashboard com total de gastos, total investido, quantidade de ativos e distribuição por categoria.
- Validação nativa, expressões regulares e mensagens customizadas.
- Máscaras de moeda e quantidade com jQuery Mask.
- Consulta assíncrona de cotações na brapi.dev com tratamento de erros.
- Persistência local por meio do JSON Server.
