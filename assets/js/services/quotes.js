// Importa a URL da brapi.dev e o utilitário de normalização de ticker.
import { URL_COTACAO_BRAPI } from '../core/config.js';
import { normalizarTicker } from '../core/format.js';

// Consulta na brapi.dev a cotação atual de um ativo e retorna os dados normalizados.
export async function buscarCotacao(ticker) {
  // Normaliza o ticker (maiúsculas, sem espaços) para enviar à API.
  const simbolo = normalizarTicker(ticker);
  // Variável que armazenará a resposta HTTP.
  let resposta;

  try {
    // Faz a requisição à brapi.dev com o símbolo codificado na query string.
    resposta = await fetch(`${URL_COTACAO_BRAPI}?symbols=${encodeURIComponent(simbolo)}`);
  } catch {
    // Trata falha de rede/conexão com a brapi.dev.
    throw new Error('Não foi possível consultar a brapi.dev. Verifique sua conexão.');
  }

  // Variável que armazenará o JSON retornado pela API.
  let dados;

  try {
    // Converte a resposta em JSON.
    dados = await resposta.json();
  } catch {
    // Trata resposta que não é JSON válido.
    throw new Error('A brapi.dev retornou uma resposta inválida.');
  }

  // Verifica se a resposta HTTP falhou ou se a API retornou uma flag de erro.
  if (!resposta.ok || dados.error) {
    // Caso especial: ativo exige token de autenticação.
    if (dados.code === 'MISSING_TOKEN') {
      throw new Error('Este ativo não está disponível sem token. Tente PETR4, MGLU3, VALE3 ou ITUB4.');
    }

    // Caso especial: limite de requisições excedido.
    if (resposta.status === 429) {
      throw new Error('Limite de consultas da brapi.dev atingido. Aguarde e tente novamente.');
    }

    // Erro genérico retornado pela API ou mensagem padrão.
    throw new Error(dados.message || 'Não foi possível consultar a cotação.');
  }

  // Pega o primeiro resultado retornado pela brapi.dev.
  const resultado = dados.results?.[0];

  // Se não houver resultado ou dados do ativo, informa que a cotação não foi encontrada.
  if (!resultado || !resultado.data) {
    throw new Error('Cotação não encontrada para este ativo.');
  }

  // Retorna os dados da cotação já traduzidos para nomes em português.
  return {
    // Código do ativo (ex.: PETR4).
    simbolo: resultado.symbol,
    // Nome completo ou abreviado da empresa/ativo.
    nome: resultado.data.longName || resultado.data.shortName || resultado.symbol,
    // Preço atual do ativo no mercado.
    preco: resultado.data.regularMarketPrice,
    // Variação percentual do preço no dia.
    variacaoPercentual: resultado.data.regularMarketChangePercent,
    // Moeda da cotação (padrão BRL).
    moeda: resultado.data.currency || 'BRL'
  };
}
