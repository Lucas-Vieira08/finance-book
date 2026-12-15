# 🛠️ Especificação Técnica (Tech Spec) - FinanceBook

Este documento descreve a arquitetura implementada na versão final (**Entrega 3**) do projeto **FinanceBook — Livro Financeiro**.

## 1. Visão Geral da Arquitetura

O FinanceBook é uma aplicação web multipágina estática, executada localmente com suporte de uma API fake:

```text
Navegador
   │
   ├── HTML + Bootstrap + CSS puro
   ├── Módulos JavaScript (ES Modules)
   │      ├── sessionStorage → sessão simulada
   │      └── fetch → JSON Server (API fake)
   ├── fetch → brapi.dev (cotações)
   └── CSS → Google Fonts (fonte Inter, via CDN)
```

- O **JSON Server 0.17.4** serve os arquivos estáticos na porta `3000` e expõe os endpoints da API fake a partir de `db.json`. Os scripts usam `--host 127.0.0.1`, restringindo a execução ao loopback.
- As páginas internas usam uma sessão simulada armazenada em `sessionStorage`.
- Os registros são persistidos em `db.json` pelo JSON Server.
- As cotações são obtidas diretamente da **brapi.dev** no navegador e não são persistidas.
- A única dependência carregada por CDN é a fonte **Inter** (Google Fonts), referenciada no `<head>` de todas as páginas. Bootstrap, jQuery, jQuery Mask e Bootstrap Icons são servidos localmente; sem acesso ao CDN, o navegador usa a fonte de sistema definida em `tokens.css`.

A aplicação não possui backend próprio, autenticação real ou controle de acesso no servidor.

---

## 2. Modelo de Dados (Diagrama ER)

O modelo abaixo está implementado em `db.json`.

```mermaid
erDiagram

    USUARIO ||--o{ GASTO : "possui"

    USUARIO ||--o{ INVESTIMENTO : "possui"

    USUARIO {

        string id PK "Identificador único do usuário"

        string nome "Nome do usuário"

        string email "Endereço de e-mail"

        string senha "Senha de acesso"

        string criadoEm "Data de criação"

    }

    GASTO {

        int id PK "Identificador único do gasto"

        string usuarioId FK "Referência ao usuário"

        string descricao "Descrição do gasto"

        number valor "Valor do gasto"

        string categoria "Categoria do gasto"

        string data "Data do gasto"

        string formaPagamento "Forma de pagamento"

        boolean recorrente "Indica recorrência"

        string criadoEm "Data de criação"

    }

    INVESTIMENTO {

        int id PK "Identificador único do investimento"

        string usuarioId FK "Referência ao usuário"

        string ativo "Código do ativo"

        string tipo "Tipo de investimento"

        number quantidade "Quantidade de ativos"

        number valor "Valor investido"

        string data "Data do investimento"

        string criadoEm "Data de criação"

    }
```

No modelo implementado, o **Usuário** possui seus registros de **Gastos** e **Investimentos**. Cada registro é vinculado ao usuário por meio do campo `usuarioId`.

As informações de cotação dos ativos **não são armazenadas no banco de dados**. Esses dados são obtidos diretamente por meio da **API pública brapi.dev** quando o usuário realiza uma consulta.

---

## 3. Dicionário de Dados

### Usuário

- `id`: identificador único do usuário. A conta de demonstração tem `id` `"1"`; novos usuários recebem um UUID gerado no navegador.
- `nome`: nome do usuário.
- `email`: endereço de e-mail normalizado para letras minúsculas.
- `senha`: senha utilizada na autenticação simulada.
- `criadoEm`: data de criação em formato ISO 8601.

### Gasto

- `id`: identificador único do gasto, gerado pelo JSON Server.
- `usuarioId`: referência ao usuário responsável pelo registro.
- `descricao`: descrição do gasto. Exemplo: **"Supermercado"**.
- `valor`: valor monetário do gasto, armazenado como número.
- `categoria`: categoria do gasto (`alimentacao`, `transporte`, `moradia` ou `lazer`).
- `data`: data em que o gasto foi realizado, no formato `YYYY-MM-DD`.
- `formaPagamento`: forma de pagamento (`pix`, `credito`, `debito` ou `dinheiro`).
- `recorrente`: indica se o gasto é recorrente.
- `criadoEm`: data de criação em formato ISO 8601.

### Investimento

- `id`: identificador único do investimento, gerado pelo JSON Server.
- `usuarioId`: referência ao usuário responsável pelo registro.
- `ativo`: para ações e fundos, o ticker da B3 (formato `PETR4` ou `HGLG11`; exemplos de cotação sem token: **PETR4, MGLU3, VALE3 ou ITUB4**). Para renda fixa e criptomoedas, o nome livre do ativo (ex.: "Bitcoin", "Tesouro Selic 2029").
- `tipo`: tipo de investimento (`acoes`, `renda-fixa`, `fundos` ou `criptomoedas`).
- `quantidade`: quantidade de cotas, informada pelo usuário e armazenada como número.
- `valor`: valor investido na operação, armazenado como número. Em ações e fundos é calculado como quantidade × cotação atual (brapi.dev); se a cotação não estiver disponível, e em renda fixa e criptomoedas, é informado pelo usuário.
- `data`: data em que o investimento foi realizado, no formato `YYYY-MM-DD`.
- `criadoEm`: data de criação em formato ISO 8601.

---

## 4. API Fake Local

A persistência é feita pelo **JSON Server 0.17.4**, configurado no `package.json`:

```json
"start": "json-server --watch db.json --port 3000 --host 127.0.0.1 --static ."
```

Endpoints utilizados:

| Método | Endpoint                       | Uso                                      |
| ------ | ------------------------------ | ---------------------------------------- |
| `GET`  | `/usuarios?email=...`          | Login e verificação de e-mail duplicado. |
| `POST` | `/usuarios`                    | Cadastro de usuário.                     |
| `GET`  | `/gastos?usuarioId=...`        | Listagem e filtros de gastos.            |
| `POST` | `/gastos`                      | Criação de gasto.                        |
| `GET`  | `/investimentos?usuarioId=...` | Listagem da carteira.                    |
| `POST` | `/investimentos`               | Criação de investimento.                 |

Os filtros de gastos usam os parâmetros `categoria`, `data_gte` e `data_lte`, além de `_sort=data` e `_order=desc`.

O módulo `assets/js/core/api.js` centraliza as requisições, monta query strings e converte erros de rede ou HTTP em mensagens para a interface.

---

## 5. API Pública de Cotações

A aplicação utiliza a **brapi.dev** como fonte externa de cotações.

### Endpoint

```text
GET https://brapi.dev/api/v2/stocks/quote?symbols={ATIVO}
```

Exemplo:

```text
https://brapi.dev/api/v2/stocks/quote?symbols=PETR4
```

### Fluxo

```text
Usuário informa o ticker (o ativo não precisa estar cadastrado)
        ↓
Validação do formato
        ↓
Requisição assíncrona para a brapi.dev
        ↓
Recebimento da cotação atual
        ↓
Exibição de ativo, nome, preço e variação
```

Entre os dados retornados pela API, a aplicação utiliza:

- Código do ativo;
- Nome do ativo;
- Cotação atual;
- Variação percentual.

A cotação obtida pela API **não é armazenada como registro permanente no banco de dados**.

Caso a API esteja indisponível, o ativo não seja encontrado ou ocorra um erro na consulta, o sistema informa o usuário sem comprometer os dados dos investimentos já cadastrados.

A integração não utiliza token para os ativos de teste. A conta de demonstração é pública e fica registrada em `db.json` e no README; não há token ou segredo privado no código.

---

## 6. Organização do JavaScript

O código funcional utiliza **ES Modules nativos**, sem bundler ou framework SPA.

```text
assets/js/
├── core/
│   ├── config.js       # URL da API, chaves de storage e redirecionamentos permitidos
│   ├── api.js          # cliente fetch para o JSON Server
│   ├── format.js       # moeda, quantidade, data e normalização de ticker
│   ├── session.js      # sessão simulada e proteção de páginas
│   ├── storage.js      # filtros de gastos e último ticker
│   └── validation.js   # regras, regex e validação customizada de formulários
├── services/
│   ├── auth.js         # login e cadastro
│   ├── gastos.js       # listagem e criação de gastos
│   ├── investimentos.js# listagem e criação de investimentos
│   └── quotes.js       # integração com a brapi.dev
├── ui/
│   ├── feedback.js     # alertas, estados de carregamento e botões
│   ├── masks.js        # jQuery Mask Plugin
│   ├── table-search.js # busca instantânea das tabelas com jQuery
│   └── tables.js       # renderização de tabelas com jQuery
└── pages/
    ├── login.js
    ├── cadastro.js
    ├── dashboard.js
    ├── gastos.js
    ├── gasto-form.js
    ├── investimentos.js
    └── investimento-form.js
```

Cada página HTML carrega apenas o módulo de entrada correspondente com `type="module"`.

### jQuery e plugin

- **jQuery 4.0.0** é utilizado para seleção de elementos, manipulação do DOM, eventos e renderização das tabelas.
- A busca instantânea das tabelas de gastos e investimentos usa jQuery em `assets/js/ui/table-search.js`.
- **jQuery Mask Plugin 1.14.16** aplica máscaras de moeda e quantidade nos formulários.
- As bibliotecas são servidas localmente em `assets/vendor/jquery/` e `assets/vendor/jquery-mask/`. Elas também constam como dependências no `package.json`, que é a origem das cópias em `assets/vendor/`.

### Validação

A validação é customizada e reutilizável:

- atributos HTML nativos (`required`, `type`, `pattern`, `min`, `maxlength`);
- validação via `ValidityState`;
- expressões regulares para nome, e-mail, senha, descrição e ticker;
- mensagens por campo em elementos `.fb-field-error`;
- validação de valor monetário, quantidade e confirmação de senha.

A biblioteca `jquery-validation` não é utilizada.

### Sessão e Web Storage

- `sessionStorage`: armazena a sessão simulada (`financebook.session`).
- `localStorage`: armazena os filtros de gastos (`financebook.gastoFilters`) e o último ticker consultado (`financebook.lastTicker`).
- Páginas internas redirecionam para `login.html` quando não há sessão.
- O redirecionamento pós-login aceita apenas destinos permitidos.

---

## 7. Tecnologias

- **HTML5**
- **CSS puro (CSS3)**
- **Bootstrap 5.3.8**
- **Bootstrap Icons 1.11.3** (servido localmente em `assets/vendor/bootstrap-icons/`)
- **Google Fonts** — fonte Inter, por CDN
- **JavaScript ES6+** com ES Modules
- **jQuery 4.0.0**
- **jQuery Mask Plugin 1.14.16**
- **JSON Server 0.17.4**
- **brapi.dev**
- **Node.js**
- **NPM**
- **Git**
- **GitHub**
- **gh-pages 6.3.0** — ferramenta de publicação no GitHub Pages (`devDependency`)
- **ESLint, Stylelint e Prettier** — análise estática e formatação (`npm run lint` e `npm run format`)

### Arquitetura CSS

O projeto utiliza **CSS puro**, organizado nos seguintes arquivos:

- `assets/css/tokens.css`: variáveis de design (cores, tipografia, espaçamento e demais tokens).
- `assets/css/base.css`: estilos base e normalizações.
- `assets/css/layout.css`: estrutura e layout responsivo com Flexbox e Grid.
- `assets/css/components.css`: componentes reutilizáveis da interface.
- `assets/css/pages.css`: estilos específicos das páginas.

As páginas carregam o `bootstrap.min.css` antes desses arquivos; o `tokens.css` sobrescreve as variáveis `--bs-*` com os tokens do projeto. O JavaScript do Bootstrap (`bootstrap.bundle.min.js`) é carregado apenas em `gastos.html`, onde o modal de ajuda o utiliza. O menu de navegação em telas pequenas usa o elemento nativo `<details>`, sem JavaScript.

---

## 8. Limitações Conhecidas

- A autenticação é simulada no cliente; não há sessão segura no servidor.
- As senhas são armazenadas em texto no `db.json` porque o projeto é acadêmico e não utiliza backend.
- O JSON Server não aplica autorização por usuário; o isolamento é feito pelas consultas da aplicação.
- O JSON Server serve a raiz do projeto (incluindo `db.json` e o código-fonte) e não aplica controle de acesso aos arquivos estáticos. Por isso, os scripts são vinculados a `127.0.0.1` e não devem ser expostos na rede.
- Edição e exclusão de gastos e investimentos ficaram fora do escopo do projeto.
- A aplicação depende de execução local e da disponibilidade da brapi.dev para cotações; a publicação no GitHub Pages não fornece a API fake.
