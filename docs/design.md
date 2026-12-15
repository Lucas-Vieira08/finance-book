# Design System — FinanceBook

> **Framework:** Bootstrap 5.3.8  
> **Fonte:** Inter (Google Fonts, carregada por CDN)  
> **Ícones:** Bootstrap Icons 1.11.3 (servidos localmente)  
> **Protótipo:** [Stitch](https://stitch.withgoogle.com/projects/18410765180009445588)

---

## 1. Cores

| Token        | Valor                | Uso                                              |
| ------------ | -------------------- | ------------------------------------------------ |
| `primary`    | `#0F172A` (Navy)     | Botões principais, navbar, títulos               |
| `secondary`  | `#10B981` (Verde)    | Valores positivos, sucesso, variações favoráveis |
| `error`      | `#EF4444` (Vermelho) | Gastos, erros, alertas críticos                  |
| `background` | `#F8FAFC`            | Fundo das páginas                                |
| `surface`    | `#FFFFFF`            | Cards, containers, modais                        |
| `border`     | `#E2E8F0`            | Bordas, divisores, inputs                        |

**Status (Soft):**

- Sucesso: `#ECFDF5` + `#059669`
- Alerta: `#FEF3C7` + `#D97706`
- Erro: `#FEF2F2` + `#DC2626`
- Neutro: `#F1F5F9` + `#475569`

**Justificativa:** Azul escuro transmite confiança; verde e vermelho seguem convenções visuais do contexto financeiro; tons suaves reduzem o impacto visual.

---

## 2. Tipografia

**Fonte:** `Inter` (única família para consistência)

| Estilo         | Tamanho                  | Peso | Uso                                  |
| -------------- | ------------------------ | ---- | ------------------------------------ |
| `display`      | `clamp(2rem, 4vw, 3rem)` | 700  | Saldos e valores em destaque         |
| `h1`           | `2rem`                   | 600  | Títulos principais                   |
| `h2`           | `1.5rem`                 | 600  | Subtítulos                           |
| `body-md`      | `0.875rem`               | 400  | Corpo de texto e tabelas             |
| `label-sm`     | `0.75rem`                | 600  | Labels, headers e chips              |
| `numeric-data` | `0.875rem`               | 500  | Valores financeiros + `tabular-nums` |

---

## 3. Componentes

### Botões

| Tipo      | Cor                   | Uso                                   |
| --------- | --------------------- | ------------------------------------- |
| Primary   | `#0F172A`             | Salvar, Novo gasto, Novo investimento |
| Secondary | `#FFFFFF` + `#E2E8F0` | Cancelar, Voltar                      |
| Success   | `#10B981`             | Confirmações positivas                |
| Danger    | `#EF4444`             | Excluir e ações irreversíveis         |

### Cards

- Background: `#FFFFFF`
- Borda: `1px solid #E2E8F0`
- Raio: `8px`
- Sombra: `0px 1px 3px rgba(0,0,0,0.05)`
- Usados para saldos, gastos, investimentos e cotações

### Inputs

- Borda default: `1px solid #E2E8F0`
- Borda focus: `1px solid #0F172A`
- Borda error: `1px solid #EF4444`
- Label sempre acima
- Utilizar atributos nativos e `ValidityState` com mensagens customizadas

### Tabelas

- Header: `#F8FAFC` + `label-sm`
- Row hover: `#F8FAFC`
- Colunas numéricas: alinhadas à direita + `tabular-nums`
- Tabelas responsivas: em telas pequenas as linhas são empilhadas, com o rótulo de cada coluna (`data-label`) antes do valor (`.fb-table-stack`)

### Chips

- Fundo claro + texto escuro
- Raio: `9999px`
- Texto: `label-sm`
- Usados para classificações, como a indicação de gasto recorrente

### Feedback

- Sucesso: operação concluída
- Erro: operação ou requisição não concluída
- Alerta: atenção necessária
- Neutro: informações gerais
- Utilizar o componente de alerta do Design System (`.fb-alert`)

### Filtros

- Filtro por período, categoria e tipo quando aplicável
- Utilizar `select`, `input` e componentes do Bootstrap

### Estado vazio

- Mensagem objetiva
- Orientação para a próxima ação
- Botão relacionado à ação quando aplicável

### Cotações

- Card com ativo, cotação atual e variação
- Integração com a API pública `brapi.dev`, consultada a partir do ticker informado (o ativo não precisa estar cadastrado)
- Exibir feedback de carregamento, sucesso e erro caso a API esteja indisponível

---

## 4. Layout e Responsividade

**Framework:** Bootstrap 5.3.8

- Grid baseado no sistema de 12 colunas do Bootstrap
- Layout responsivo com Flexbox e Grid
- `max-width`: `1280px`
- Espaçamentos baseados em múltiplos de `4px`
- Utilizar unidades relativas (`rem`, `%`, `vw`, `vh`) sempre que possível

**Breakpoints:**

- Mobile: `< 768px`
- Mobile ampliado: `576px – 767px` — a partir de 576px, o grid de indicadores passa a usar 2 colunas
- Tablet: `768px – 991px`
- Desktop: `≥ 992px`

**Navegação:**

- Desktop: navbar completa
- Mobile: menu hambúrguer implementado com o elemento nativo `<details>`/`<summary>`, sem JavaScript
- Conteúdo reorganizado conforme o tamanho da tela

---

## 5. Imagens

- `max-width: 100%`
- `height: auto`
- Preferência por formatos `WebP` ou `AVIF`
- Utilizar carregamento `lazy` nas imagens abaixo da dobra (a imagem principal da página inicial usa `eager`; a ilustração da seção de recursos usa `lazy`)
- Utilizar `srcset` e `sizes` para carregamento adaptativo
- Imagens devem se adaptar ao espaço disponível

---

## 6. Acessibilidade

- Contraste mínimo: `4.5:1` para texto normal e `3:1` para texto grande
- Foco visível em elementos interativos
- Área de toque mínima: `44x44px`
- Suporte a zoom de até `200%`
- Utilizar HTML semântico e atributos apropriados

## 7. Desvios intencionais em relação ao protótipo do Stitch

O protótipo inicial foi feito no Stitch. A implementação mantém a identidade visual (Inter, cards brancos com borda clara, navy + verde + vermelho, rosca por categoria), mas adota as decisões abaixo por escopo e por restrições do framework.

| Item                                   | Stitch                                            | Implementação                                                             | Motivo                                                 |
| -------------------------------------- | ------------------------------------------------- | ------------------------------------------------------------------------- | ------------------------------------------------------ |
| Cores                                  | `#091426`, `#006c49`, `#ba1a1a`, fundo `#fbf8fa`  | `#0f172a`, `#10b981`, `#ef4444`, fundo `#f8fafc` (tokens em `tokens.css`) | Tokens próprios do projeto, com contraste verificado.  |
| Navegação                              | Menu lateral (desktop) e barra inferior (celular) | Barra superior e menu sanduíche (`<details>`) no celular                  | Mais simples com Bootstrap e sem JavaScript adicional. |
| Formulários                            | Painel lateral sobre a listagem                   | Páginas separadas (`gasto-form.html`, `investimento-form.html`)           | Permite validação e envio independentes da listagem.   |
| Login e cadastro                       | Cartão único com abas, cadastro em tela dividida  | Páginas `login.html` e `cadastro.html` separadas                          | Uma rota por responsabilidade.                         |
| Edição e exclusão                      | Presentes                                         | Fora do escopo do projeto                                                 | Declarado no README.                                   |
| Notas, orçamento, saldo e estatísticas | Presentes como exemplo                            | Não implementados                                                         | Não fazem parte dos requisitos; evita dados fictícios. |
