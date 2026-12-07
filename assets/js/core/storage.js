import { STORAGE_KEYS } from './config.js';

export function loadGastoFilters() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.gastoFilters);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function saveGastoFilters(filters) {
  localStorage.setItem(STORAGE_KEYS.gastoFilters, JSON.stringify(filters));
}

export function clearGastoFilters() {
  localStorage.removeItem(STORAGE_KEYS.gastoFilters);
}

export function loadLastTicker() {
  return localStorage.getItem(STORAGE_KEYS.lastTicker) || 'PETR4';
}

export function saveLastTicker(ticker) {
  localStorage.setItem(STORAGE_KEYS.lastTicker, ticker);
}
