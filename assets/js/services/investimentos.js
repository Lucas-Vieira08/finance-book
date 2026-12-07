import { api } from '../core/api.js';

export function listInvestimentos(usuarioId) {
  return api.get('investimentos', {
    usuarioId: String(usuarioId),
    _sort: 'data',
    _order: 'desc'
  });
}

export function createInvestimento(investimento) {
  return api.post('investimentos', investimento);
}
