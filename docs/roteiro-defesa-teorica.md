# Roteiro de defesa — Entrega 3 (FinanceBook)

Roteiro para a apresentação e a defesa técnica. Fale com suas próprias palavras: as respostas abaixo são um guia para entender o código, não um texto para decorar.

A defesa tem três partes:

1. Demonstração da aplicação funcionando.
2. Defesa dos IDs de código (RA2 a RA5): para cada ID, quatro perguntas e a resposta apontando para o arquivo.
3. Revisão dos IDs de layout (RA1): o que mostrar e uma explicação curta.

Antes de começar:

- Rode `npm install` (uma vez) e `npm start`. O JSON Server serve a aplicação e a API em `http://localhost:3000`.
- O `db.json` deve estar só com os dados de demonstração (`git status` não pode mostrar `db.json` modificado). Contas e registros criados durante a apresentação são gravados nele; depois, restaure com `git checkout -- db.json`.
- Conta de demonstração: `demo@financebook.local` / `demo1234`.
- A cotação usa a brapi.dev sem token, apenas para `PETR4`, `MGLU3`, `VALE3` e `ITUB4`. Precisa de internet.
- O site publicado no GitHub Pages não tem a API fake. Ele só funciona com o JSON Server ligado no computador de quem apresenta; por isso a demonstração é feita localmente.

---

## Parte 1 — Demonstração (roteiro de cena)

| #   | O que mostrar                                                                                                                                                                                                 | O que explicar                                                                                                    |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| 1   | Página inicial (`index.html`): proposta, imagem principal e botões "Criar conta" e "Entrar".                                                                                                                  | Página pública, com o aviso de que o FinanceBook é informativo e não realiza operações financeiras reais (RN14).  |
| 2   | Abrir `dashboard.html` direto, sem login.                                                                                                                                                                     | A página é protegida: sem sessão, redireciona para `login.html`. A sessão é simulada, em `sessionStorage` (RN16). |
| 3   | Cadastro: enviar vazio, depois e-mail inválido, senha fraca e senhas diferentes; por fim criar a conta.                                                                                                       | Validação customizada por campo, com mensagens em português. A conta é gravada via `POST /usuarios`.              |
| 4   | Login com senha errada (mensagem de erro) e depois com a conta correta.                                                                                                                                       | A API é consultada por e-mail; credenciais inválidas não criam sessão.                                            |
| 5   | Dashboard: total de gastos, total investido, quantidade de ativos e distribuição por categoria.                                                                                                               | Os dados vêm de `GET` filtrado por `usuarioId`; cada usuário só vê os próprios registros (RN08).                  |
| 6   | Novo gasto: enviar vazio (erros e foco no primeiro campo), digitar o valor (máscara), escolher categoria (select), forma de pagamento (radio) e marcar recorrente (checkbox). Salvar.                         | Validação nativa e customizada, máscara de moeda, e o redirecionamento para a listagem com o gasto novo.          |
| 7   | Gastos: ver o chip "Recorrente", filtrar por categoria e período, recarregar a página (filtro continua), digitar na busca, informar período inválido e clicar em "Limpar".                                    | Filtros persistem no `localStorage`; a busca instantânea é jQuery sobre as linhas já carregadas.                  |
| 8   | Novo investimento: trocar o tipo e mostrar que "Bitcoin" vale em criptomoedas e é recusado em ações; em ações, digitar `PETR4`, "Consultar cotação atual", informar as cotas e ver o valor calculado. Salvar. | O `pattern` do ativo muda com o tipo. O usuário informa a quantidade de cotas e a cotação calcula o valor (US09). |
| 9   | Investimentos: carteira e total investido; consultar `PETR4` no card de cotações; depois um ticker inválido e um ativo sem cobertura.                                                                         | Consulta assíncrona à brapi.dev com `try/catch`; a cotação só é exibida, nunca gravada (RN11, RN12).              |
| 10  | Parar o `npm start`, recarregar a lista e mostrar a mensagem de erro (sem tela em branco). Subir o servidor de novo.                                                                                          | Falha de rede vira mensagem para o usuário, sem perder os dados já cadastrados.                                   |
| 11  | Em `gastos.html`, abrir o modal "Como registrar um gasto".                                                                                                                                                    | Componente JavaScript do Bootstrap (ID 04).                                                                       |
| 12  | Reduzir a janela (celular): menu hambúrguer e tabelas empilhadas.                                                                                                                                             | Menu com `<details>`, sem JavaScript; tabelas responsivas com rótulo por coluna.                                  |
| 13  | Clicar em "Sair" e tentar voltar a uma página interna.                                                                                                                                                        | A sessão é removida do `sessionStorage` e a página protegida volta ao login.                                      |
| 14  | Terminal: `node -v`, `npm -v`, `npm run lint` e `npm run format:check`.                                                                                                                                       | Ambiente Node.js e NPM, ESLint, Stylelint e Prettier sem erros.                                                   |

---

## Parte 2 — Defesa dos IDs (RA2 a RA5)

### ID 11 — Validação HTML nativa

Arquivos: `gasto-form.html:84-129`, `assets/js/core/validation.js:91-117`, `assets/js/pages/gasto-form.js:66-69`.

1. **Quais atributos nativos foram usados?** `required`, `type="date"`, `minlength`, `maxlength` e `pattern` nos formulários de gasto, investimento e cadastro.
2. **Por que `novalidate` no formulário?** Para o JavaScript mostrar mensagens em português, no lugar dos balões do navegador, e controlar o foco.
3. **Como a mensagem aparece?** `getNativeMessage` lê o `ValidityState` do campo (`valueMissing`, `tooShort`, `patternMismatch`...) e devolve o texto; `setError` mostra a mensagem no elemento `.fb-field-error` do campo.
4. **Quando a validação acontece?** Ao sair do campo (`blur`) e, depois do primeiro erro, a cada digitação (`validation.js:172-223`). No envio, todos os campos são validados de novo e o foco vai para o primeiro inválido. Ao salvar, há mensagem de sucesso; se a API falhar, de erro (`gasto-form.js:66-69`).

### ID 12 — Expressões regulares

Arquivos: `assets/js/core/validation.js:1-7` e `140-143`, `investimento-form.html:94`, `assets/js/pages/investimento-form.js:23-57` e `112-123`.

1. **Quais regex existem?** `patterns` tem nome, e-mail, descrição, ticker (`^[A-Z]{4}[0-9]{1,2}$`) e senha (mínimo de 8 caracteres, com letra e número, usando _lookahead_).
2. **Como o ticker é tratado?** `normalizeTicker` (`format.js:65`) deixa o texto em maiúsculas; a regex valida o formato `PETR4` ou `HGLG11`.
3. **O ativo sempre é ticker?** Não. Em ações e fundos o ativo segue a regex do ticker; em renda fixa e criptomoedas aceita nome livre, validado pela regex de descrição (`investimento-form.js:23-57`).
4. **Por que validar no HTML e no JavaScript?** O `pattern` do HTML cobre o formato básico; a regex em JavaScript permite regra por tipo e mensagem própria (`validation.js:140-143`).

### ID 13 — Select, radio e checkbox

Arquivos: `gasto-form.html:118-124`, `133-167`, `171-175`, `investimento-form.html:103-109`, `assets/js/pages/gasto-form.js:56-65`.

1. **Onde estão os três tipos de campo?** `select` de categoria (gasto) e de tipo (investimento), `radio` de forma de pagamento e `checkbox` de recorrência.
2. **Como o valor chega ao objeto enviado?** Os campos têm `name`; o `FormData` lê `categoria`, `formaPagamento` e `recorrente`, e o objeto vai no `POST` (`gasto-form.js:56-65`).
3. **Como o checkbox vira dado?** `data.get('recorrente') === 'on'` produz um booleano, gravado como `recorrente` no `db.json`.
4. **Por que o select tem a opção vazia desabilitada?** Para obrigar a escolha: com `required`, o envio sem seleção é bloqueado com mensagem.

### ID 14 — Web Storage

Arquivos: `assets/js/core/session.js:3-25`, `assets/js/core/storage.js:3-26`, `assets/js/pages/gastos.js:23-28`, `76` e `83`.

1. **O que fica em cada storage?** `sessionStorage`: a sessão simulada. `localStorage`: filtros de gastos e último ticker consultado.
2. **Por que dois storages?** A sessão deve acabar ao fechar a aba; filtros e último ticker são preferências que devem persistir entre visitas.
3. **E se o valor salvo estiver corrompido ou o storage bloqueado?** Cada leitura está em `try/catch`; em caso de erro, a página usa o valor padrão (sem sessão, `{}` ou `PETR4`) e continua funcionando.
4. **A senha é guardada no navegador?** Não. A sessão guarda só `id`, `nome` e `email` (`session.js:12-24`).

### ID 15 — Node.js e NPM

Arquivos: `package.json:1-45`, `.gitignore:1-2`.

1. **Para que o Node e o NPM são usados?** Instalar dependências (`npm install`) e rodar scripts: `start`, `api`, `lint`, `format`.
2. **O que são `dependencies` e `devDependencies`?** Bootstrap, jQuery, jQuery Mask e JSON Server ficam em `dependencies`; ESLint, Stylelint, Prettier e `gh-pages` ficam em `devDependencies`.
3. **Por que `node_modules` não vai para o Git?** Ele é gerado pelo `npm install` a partir do `package.json` e do `package-lock.json`; o `.gitignore` o exclui.
4. **Para que serve o `package-lock.json`?** Fixa as versões exatas instaladas (por exemplo, Bootstrap 5.3.8 e jQuery 4.0.0), para o ambiente ser reproduzível.

### ID 16 — Git e GitHub

Arquivos: histórico do repositório e tags `entrega-2` e `entrega-3`.

1. **Como o histórico foi organizado?** Commits pequenos com mensagens semânticas (`feat:`, `fix:`, `docs:`).
2. **Para que servem as tags?** Marcam o estado exato de cada entrega: `entrega-2` e `entrega-3`, ambas no remoto.
3. **O que o `.gitignore` evita?** Subir `node_modules` e `.env`.
4. **Onde o projeto está publicado?** No GitHub Pages (<https://lucas-vieira08.github.io/finance-book/>). Sem a API fake, o site mostra a mensagem de erro de conexão, o que é esperado.

### ID 17 — README padronizado

Arquivo: `README.md:98-104`, `106-163`, `165-194`.

1. **O que o README descreve?** Identificação, descrição, tecnologias com versões, API pública, publicação, instruções de execução, checklist dos 24 IDs e funcionalidades.
2. **Como outra pessoa roda o projeto?** `npm install`, `npm start` e abrir `http://localhost:3000`; conta de demonstração no próprio README.
3. **Onde estão as limitações?** Ao final da seção de execução: sessão simulada, senhas em texto no `db.json`, ausência de edição e exclusão e dependência do JSON Server local.
4. **Por que o ID 10 está desmarcado?** O projeto só tem uma imagem, no topo da página; ela usa WebP e `srcset`, mas não há imagem fora da primeira tela para usar `loading="lazy"`. O item é parcial.

### ID 18 — Organização modular

Arquivos: `assets/js/`, `docs/architecture.md:209-270`, `README.md:209-221`.

1. **Qual a responsabilidade de cada pasta?** `core/` tem configuração, cliente da API, sessão, storage, formatação e validação; `services/` fala com o JSON Server e a brapi.dev; `ui/` cuida de alertas, máscaras e tabelas; `pages/` é o ponto de entrada de cada página.
2. **Por que `type="module"`?** Cada página importa só o que usa e não há variáveis globais compartilhadas.
3. **Onde ficam as configurações?** Em `core/config.js`: URL da API, URL da brapi.dev, chaves do Web Storage e rótulos.
4. **Como uma mudança fica isolada?** Trocar a URL da API muda só o `config.js`; trocar a fonte de cotações muda só o `services/quotes.js`.

### ID 19 — Linters e formatadores

Arquivos: `eslint.config.js:1-23`, `.stylelintrc.json:1-16`, `.prettierrc.json:1-20`, `package.json:12-16`.

1. **Quais ferramentas e o que cada uma verifica?** ESLint analisa o JavaScript em `assets/js`; Stylelint, o CSS em `assets/css`; Prettier, o formato de todo o projeto.
2. **Como executar?** `npm run lint` (ESLint e Stylelint), `npm run format` e `npm run format:check`.
3. **O que o `.editorconfig` faz?** Padroniza codificação, indentação de 2 espaços e fim de linha LF entre editores.
4. **O que ficou fora da análise?** `assets/vendor/` e `node_modules`, que são código de terceiros.

### ID 20 — jQuery (DOM, eventos e animação)

Arquivos: `assets/js/ui/feedback.js:10-13`, `assets/js/ui/table-search.js:7-82`, `assets/js/ui/tables.js:42-104`, `assets/js/pages/dashboard.js:96-110`.

1. **Onde o jQuery é usado?** Alertas com `fadeIn`, busca instantânea nas tabelas, criação das linhas das tabelas e atualização dos cards do dashboard.
2. **Como a busca instantânea funciona?** Um evento de digitação filtra as linhas já carregadas, sem nova chamada à API, e mostra "Nenhum resultado encontrado" quando não há correspondência.
3. **Por que `.text()` e não `.html()`?** Os dados vêm da API; com `.text()`, um descrição com HTML aparece como texto e não é executada.
4. **De onde vem o jQuery?** De `assets/vendor/jquery/`, local, carregado antes dos módulos de cada página.

### ID 21 — Plugin jQuery Mask

Arquivos: `assets/js/ui/masks.js:1-15`, `gasto-form.html:111` e `205-206`.

1. **Qual plugin e para quê?** jQuery Mask 1.14.16, para máscara de moeda e de quantidade.
2. **Como ele é ligado?** Os campos têm `data-mask="currency"` ou `"quantity"`, e `applyInputMasks` aplica `.mask('#.##0,00', { reverse: true })`.
3. **A máscara substitui a validação?** Não. Ela só formata a digitação; o valor é convertido (`parseCurrency`) e validado no envio.
4. **Por que está em `assets/vendor/`?** Para funcionar sem CDN em tempo de execução; a versão vem das dependências do NPM.

### ID 22 — POST no JSON Server

Arquivos: `assets/js/core/api.js:56-61`, `assets/js/services/gastos.js:25-27`, `assets/js/pages/gasto-form.js:56-67`.

1. **Como o envio é feito?** `api.post` faz `fetch` com `method: 'POST'`, `Content-Type: application/json` e o corpo em `JSON.stringify`.
2. **Quais coleções recebem `POST`?** `/usuarios` (cadastro), `/gastos` e `/investimentos`.
3. **Como o e-mail repetido é evitado?** Antes do `POST /usuarios`, `register` faz um `GET` por e-mail e recusa se já existir (`services/auth.js`).
4. **E se o servidor estiver fora?** `request` converte o erro de rede em mensagem para o usuário; o formulário mostra o aviso e mantém os dados digitados.

### ID 23 — GET para exibir dados

Arquivos: `assets/js/services/gastos.js:3-22`, `assets/js/pages/gastos.js:54-58`, `assets/js/pages/dashboard.js:96-110`.

1. **Como a lista de gastos é carregada?** `listGastos` faz `GET /gastos` com `usuarioId`, `_sort=data` e `_order=desc`; a tabela é montada com a resposta.
2. **Como os filtros funcionam?** Categoria e período viram `categoria`, `data_gte` e `data_lte` na query string.
3. **Como o dashboard obtém os dados?** `Promise.all` busca gastos e investimentos juntos e os totais são calculados no navegador.
4. **O que aparece enquanto carrega e se der erro?** Alerta de "Carregando gastos..." e, no erro, uma linha de tabela com a mensagem e o aviso em vermelho.

### ID 24 — API pública (brapi.dev)

Arquivos: `assets/js/services/quotes.js:4-47`, `assets/js/pages/investimentos.js:85-94`, `assets/js/pages/investimento-form.js:59-103`.

1. **Qual endpoint?** `GET https://brapi.dev/api/v2/stocks/quote?symbols={ATIVO}`, sem token para `PETR4`, `MGLU3`, `VALE3` e `ITUB4`.
2. **Quais erros são tratados?** Falha de rede, resposta inválida, ativo sem cobertura gratuita (`MISSING_TOKEN`), limite de consultas (HTTP 429) e ativo não encontrado; todos viram mensagem na tela.
3. **A cotação é gravada?** Não. Ela é exibida e, no formulário de investimento, usada para calcular o valor a partir da quantidade de cotas.
4. **Qual a estrutura de controle?** `try/catch/finally`: o `finally` reabilita o botão e remove o estado de carregamento.

---

## Parte 3 — IDs de layout (RA1)

| ID  | O que mostrar                                  | Explicação curta                                                                                    |
| --- | ---------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| 01  | Link do Stitch no README.                      | Protótipo adaptável para mobile e desktop feito no Stitch.                                          |
| 02  | `index.html:66-67` e `178`.                    | Grid do Bootstrap: `row`, `col-lg-6`, `row-cols-md-2`.                                              |
| 03  | `layout.css:41-46`, `305` e `pages.css:48-49`. | Flexbox e Grid em CSS puro.                                                                         |
| 04  | `gastos.html:71` e `177-199`.                  | Botão com `data-bs-toggle` e modal do Bootstrap, com o bundle JavaScript.                           |
| 05  | `tokens.css:26-40`.                            | Espaçamento em `rem` e tipografia com `clamp()`.                                                    |
| 06  | `tokens.css` e `docs/design.md`.               | Design System: tokens de cor, espaçamento e tipografia documentados.                                |
| 07  | Não há arquivos `.scss`.                       | Não aplicável: o projeto usa CSS puro.                                                              |
| 08  | `tokens.css:40` e `pages.css:16-18`.           | Título fluido com `clamp(2rem, 4vw, 3rem)`.                                                         |
| 09  | `base.css:58-61` e `pages.css:5-10`.           | Imagem com `max-width: 100%`, `height: auto`, `aspect-ratio` e `object-fit`.                        |
| 10  | `index.html:83-98`.                            | **Parcial:** WebP com `srcset` e `sizes`; sem `loading="lazy"`, porque a única imagem fica no topo. |

---

## Fora do escopo

- Edição e exclusão de gastos e investimentos (US05, US06, US10, US11) não foram implementadas.
- O ID 07 (Sass/SCSS) não se aplica.
- O ID 10 foi cumprido apenas em parte.
- A autenticação é simulada: não há segurança real no servidor, e as senhas ficam em texto no `db.json`.
