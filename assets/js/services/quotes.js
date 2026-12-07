import { BRAPI_QUOTE_URL } from '../core/config.js';
import { normalizeTicker } from '../core/format.js';

export async function fetchQuote(ticker) {
  const symbol = normalizeTicker(ticker);
  let response;

  try {
    response = await fetch(`${BRAPI_QUOTE_URL}?symbols=${encodeURIComponent(symbol)}`);
  } catch {
    throw new Error('Não foi possível consultar a brapi.dev. Verifique sua conexão.');
  }

  let payload;

  try {
    payload = await response.json();
  } catch {
    throw new Error('A brapi.dev retornou uma resposta inválida.');
  }

  if (!response.ok || payload.error) {
    if (payload.code === 'MISSING_TOKEN') {
      throw new Error('Este ativo não está disponível sem token. Tente PETR4, MGLU3, VALE3 ou ITUB4.');
    }

    if (response.status === 429) {
      throw new Error('Limite de consultas da brapi.dev atingido. Aguarde e tente novamente.');
    }

    throw new Error(payload.message || 'Não foi possível consultar a cotação.');
  }

  const result = payload.results?.[0];

  if (!result || !result.data) {
    throw new Error('Cotação não encontrada para este ativo.');
  }

  return {
    symbol: result.symbol,
    name: result.data.longName || result.data.shortName || result.symbol,
    price: result.data.regularMarketPrice,
    changePercent: result.data.regularMarketChangePercent,
    currency: result.data.currency || 'BRL'
  };
}
