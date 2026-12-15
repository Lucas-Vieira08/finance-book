// Importa o cliente HTTP centralizado da aplicação.
import { clienteApi } from '../core/api.js';

// Lista os investimentos de um usuário, ordenados da data mais recente para a mais antiga.
export function listarInvestimentos(idUsuario) {
  // Executa a busca (GET /investimentos?usuarioId=...&_sort=data&_order=desc) e retorna a lista.
  return clienteApi.buscar('investimentos', {
    // Filtra pelos investimentos pertencentes ao usuário logado.
    usuarioId: String(idUsuario),
    // Ordena os resultados pela data.
    _sort: 'data',
    // Ordena do mais recente para o mais antigo.
    _order: 'desc'
  });
}

// Cria um novo investimento na API.
export function criarInvestimento(investimento) {
  // Envia o investimento (POST /investimentos) e retorna o registro criado.
  return clienteApi.enviar('investimentos', investimento);
}
