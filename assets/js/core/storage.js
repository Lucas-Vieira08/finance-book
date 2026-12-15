// Importa as chaves utilizadas no localStorage.
import { CHAVES_ARMAZENAMENTO } from './config.js';

// Carrega os filtros da tela de gastos salvos no localStorage.
export function carregarFiltrosGasto() {
  try {
    // Lê o texto JSON salvo com os filtros.
    const bruto = localStorage.getItem(CHAVES_ARMAZENAMENTO.filtrosGasto);
    // Converte o JSON em objeto ou retorna objeto vazio se não houver dados.
    return bruto ? JSON.parse(bruto) : {};
  } catch {
    // Se houver erro ao ler/interpretar, retorna objeto vazio.
    return {};
  }
}

// Salva no localStorage os filtros atuais da tela de gastos.
export function salvarFiltrosGasto(filtros) {
  // Grava os filtros serializados em JSON.
  localStorage.setItem(CHAVES_ARMAZENAMENTO.filtrosGasto, JSON.stringify(filtros));
}

// Remove os filtros de gastos armazenados.
export function limparFiltrosGasto() {
  // Apaga a chave de filtros do localStorage.
  localStorage.removeItem(CHAVES_ARMAZENAMENTO.filtrosGasto);
}

// Recupera o último ticker consultado; usa "PETR4" como padrão.
export function carregarUltimoTicker() {
  // Retorna o valor salvo ou o ticker padrão quando não há registro.
  return localStorage.getItem(CHAVES_ARMAZENAMENTO.ultimoTicker) || 'PETR4';
}

// Salva o último ticker consultado para reaproveitá-lo na próxima visita.
export function salvarUltimoTicker(ticker) {
  // Grava o ticker no localStorage.
  localStorage.setItem(CHAVES_ARMAZENAMENTO.ultimoTicker, ticker);
}
