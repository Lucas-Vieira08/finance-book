import { api } from '../core/api.js';

export function listGastos(usuarioId, filters = {}) {
  const params = {
    usuarioId: String(usuarioId),
    _sort: 'data',
    _order: 'desc'
  };

  if (filters.categoria) {
    params.categoria = filters.categoria;
  }

  if (filters.de) {
    params.data_gte = filters.de;
  }

  if (filters.ate) {
    params.data_lte = filters.ate;
  }

  return api.get('gastos', params);
}

export function createGasto(gasto) {
  return api.post('gastos', gasto);
}
