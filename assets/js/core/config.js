export const API_BASE_URL = 'http://localhost:3000';
export const BRAPI_QUOTE_URL = 'https://brapi.dev/api/v2/stocks/quote';

export const STORAGE_KEYS = {
  gastoFilters: 'financebook.gastoFilters',
  lastTicker: 'financebook.lastTicker',
  session: 'financebook.session'
};

export const CATEGORY_LABELS = {
  alimentacao: 'Alimentação',
  transporte: 'Transporte',
  moradia: 'Moradia',
  lazer: 'Lazer'
};

export const PAYMENT_LABELS = {
  pix: 'Pix',
  credito: 'Cartão de crédito',
  debito: 'Cartão de débito',
  dinheiro: 'Dinheiro'
};

export const INVESTMENT_TYPE_LABELS = {
  acoes: 'Ações',
  'renda-fixa': 'Renda fixa',
  fundos: 'Fundos',
  criptomoedas: 'Criptomoedas'
};

export const ALLOWED_REDIRECTS = ['dashboard.html', 'gastos.html', 'gasto-form.html', 'investimentos.html', 'investimento-form.html'];
