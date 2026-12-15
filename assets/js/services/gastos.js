// Importa o cliente HTTP centralizado da aplicação.
import { clienteApi } from '../core/api.js';

// Lista os gastos de um usuário aplicando filtros opcionais de categoria e período.
export function listarGastos(idUsuario, filtros = {}) {
  // Monta os parâmetros enviados ao json-server (GET /gastos?...).
  const parametros = {
    // Filtra pelos gastos pertencentes ao usuário logado.
    usuarioId: String(idUsuario),
    // Ordena os resultados pela data.
    _sort: 'data',
    // Ordena do mais recente para o mais antigo.
    _order: 'desc'
  };

  // Adiciona o filtro de categoria quando informado.
  if (filtros.categoria) {
    parametros.categoria = filtros.categoria;
  }

  // Adiciona a data inicial como filtro "maior ou igual" (data_gte) quando informada.
  if (filtros.dataInicial) {
    parametros.data_gte = filtros.dataInicial;
  }

  // Adiciona a data final como filtro "menor ou igual" (data_lte) quando informada.
  if (filtros.dataFinal) {
    parametros.data_lte = filtros.dataFinal;
  }

  // Executa a busca (GET) e retorna a lista de gastos.
  return clienteApi.buscar('gastos', parametros);
}

// Cria um novo gasto na API.
export function criarGasto(gasto) {
  // Envia o gasto (POST /gastos) e retorna o registro criado.
  return clienteApi.enviar('gastos', gasto);
}
