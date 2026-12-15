// Endereço base da API local (json-server) usada para usuários, gastos e investimentos.
export const URL_BASE_API = 'http://localhost:3000';
// Endereço público da brapi.dev para consulta de cotações de ações.
export const URL_COTACAO_BRAPI = 'https://brapi.dev/api/v2/stocks/quote';

// Nomes das chaves usadas no localStorage/sessionStorage do navegador.
export const CHAVES_ARMAZENAMENTO = {
  // Chave que guarda os filtros da tela de gastos no localStorage.
  filtrosGasto: 'financebook.filtrosGasto',
  // Chave que guarda o último ticker consultado no localStorage.
  ultimoTicker: 'financebook.ultimoTicker',
  // Chave que guarda os dados do usuário logado no sessionStorage.
  sessao: 'financebook.sessao'
};

// Mapa de valores internos de categoria para textos exibidos na interface.
export const ROTULOS_CATEGORIA = {
  // Categoria de alimentação.
  alimentacao: 'Alimentação',
  // Categoria de transporte.
  transporte: 'Transporte',
  // Categoria de moradia.
  moradia: 'Moradia',
  // Categoria de lazer.
  lazer: 'Lazer'
};

// Mapa de valores internos de forma de pagamento para textos exibidos na interface.
export const ROTULOS_PAGAMENTO = {
  // Pagamento via Pix.
  pix: 'Pix',
  // Pagamento via cartão de crédito.
  credito: 'Cartão de crédito',
  // Pagamento via cartão de débito.
  debito: 'Cartão de débito',
  // Pagamento em dinheiro.
  dinheiro: 'Dinheiro'
};

// Mapa de valores internos de tipo de investimento para textos exibidos na interface.
export const ROTULOS_TIPO_INVESTIMENTO = {
  // Investimento em ações.
  acoes: 'Ações',
  // Investimento em renda fixa.
  'renda-fixa': 'Renda fixa',
  // Investimento em fundos.
  fundos: 'Fundos',
  // Investimento em criptomoedas.
  criptomoedas: 'Criptomoedas'
};

// Lista de páginas permitidas como destino após o login, evitando redirecionamentos para URLs externas.
export const DESTINOS_PERMITIDOS = ['dashboard.html', 'gastos.html', 'gasto-form.html', 'investimentos.html', 'investimento-form.html'];
