// Importa a URL base da API definida na configuração do projeto.
import { URL_BASE_API } from './config.js';

// Monta a query string (?chave=valor) a partir de um objeto de parâmetros, ignorando valores vazios.
function montarParametrosUrl(parametros = {}) {
  // Cria o objeto nativo que serializa parâmetros de URL.
  const parametrosUrl = new URLSearchParams();

  // Percorre cada par [chave, valor] recebido.
  Object.entries(parametros).forEach(([chave, valor]) => {
    // Só adiciona o parâmetro se o valor não for vazio, nulo ou indefinido.
    if (valor !== '' && valor !== null && valor !== undefined) {
      // Converte o valor para texto e registra o parâmetro.
      parametrosUrl.set(chave, String(valor));
    }
  });

  // Serializa os parâmetros em texto no formato chave=valor&...
  const consultaSerializada = parametrosUrl.toString();
  // Retorna a query string com "?" ou texto vazio caso não existam parâmetros.
  return consultaSerializada ? `?${consultaSerializada}` : '';
}

// Executa uma requisição HTTP para a API local e trata conexão, erros e resposta vazia.
async function requisitar(caminho, opcoes = {}) {
  // Variável que armazenará a resposta do fetch.
  let resposta;

  try {
    // Faz a requisição concatenando a URL base com o caminho informado.
    resposta = await fetch(`${URL_BASE_API}${caminho}`, {
      // Repassa todas as opções recebidas (método, corpo etc.).
      ...opcoes,
      // Define os cabeçalhos, garantindo JSON e mantendo cabeçalhos extras do chamador.
      headers: {
        'Content-Type': 'application/json',
        ...(opcoes.headers || {})
      }
    });
  } catch {
    // Lança erro amigável quando a API local não está acessível.
    throw new Error('Não foi possível conectar à API local. Execute "npm start" e tente novamente.');
  }

  // Verifica se o status HTTP indica erro (fora da faixa 200-299).
  if (!resposta.ok) {
    // Mensagem padrão de erro usando o código de status retornado.
    let mensagem = `Erro ${resposta.status} ao acessar a API local.`;

    try {
      // Tenta ler o corpo JSON da resposta de erro.
      const corpo = await resposta.json();
      // Usa a mensagem enviada pela API, se existir.
      mensagem = corpo.message || mensagem;
    } catch {
      // Se o corpo não for JSON válido, mantém a mensagem padrão.
      mensagem = `Erro ${resposta.status} ao acessar a API local.`;
    }

    // Interrompe o fluxo lançando o erro tratado.
    throw new Error(mensagem);
  }

  // Se a API retornou "sem conteúdo", devolve null.
  if (resposta.status === 204) {
    return null;
  }

  // Lê o corpo da resposta como texto.
  const texto = await resposta.text();
  // Converte o texto em JSON quando houver conteúdo; caso contrário, devolve null.
  return texto ? JSON.parse(texto) : null;
}

// Objeto público para centralizar as chamadas HTTP usadas pelos serviços.
export const clienteApi = {
  // Busca (GET) uma coleção da API, opcionalmente com filtros/parâmetros.
  buscar(colecao, parametros) {
    // Requisita "/colecao" acrescido da query string montada.
    return requisitar(`/${colecao}${montarParametrosUrl(parametros)}`);
  },
  // Cria (POST) um novo registro em uma coleção da API.
  enviar(colecao, dados) {
    // Requisita "/colecao" com método POST e corpo convertido para JSON.
    return requisitar(`/${colecao}`, {
      method: 'POST',
      body: JSON.stringify(dados)
    });
  }
};
