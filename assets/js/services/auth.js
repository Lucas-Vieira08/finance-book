// Importa o cliente HTTP centralizado da aplicação.
import { clienteApi } from '../core/api.js';

// Normaliza o e-mail: remove espaços das pontas e converte para minúsculas.
function normalizarEmail(email) {
  // Converte para texto, trata nulo/indefinido, remove espaços e coloca em minúsculas.
  return String(email ?? '')
    .trim()
    .toLowerCase();
}

// Gera um identificador único para o novo usuário (UUID se disponível, com fallback baseado em tempo).
function criarIdUsuario() {
  // Usa crypto.randomUUID quando o navegador suporta; senão monta um id com a data atual.
  return globalThis.crypto?.randomUUID?.() || `user-${Date.now()}`;
}

// Autentica o usuário consultando a API pelo e-mail e conferindo a senha.
export async function entrar(email, senha) {
  // Normaliza o e-mail informado no login.
  const emailNormalizado = normalizarEmail(email);
  // Busca na API os usuários com o e-mail informado (GET /usuarios?email=...).
  const usuarios = await clienteApi.buscar('usuarios', { email: emailNormalizado });
  // Procura, entre os resultados, um usuário cujo e-mail normalizado seja igual.
  const usuario = usuarios.find((item) => normalizarEmail(item.email) === emailNormalizado);

  // Se não encontrou o usuário ou a senha não confere, lança erro de credenciais.
  if (!usuario || usuario.senha !== senha) {
    throw new Error('E-mail ou senha inválidos.');
  }

  // Retorna os dados do usuário autenticado.
  return usuario;
}

// Cadastra um novo usuário após verificar se o e-mail já está em uso.
export async function cadastrar({ nome, email, senha }) {
  // Normaliza o e-mail antes de consultar e gravar.
  const emailNormalizado = normalizarEmail(email);
  // Busca usuários existentes com o mesmo e-mail (GET /usuarios?email=...).
  const existentes = await clienteApi.buscar('usuarios', { email: emailNormalizado });

  // Se já houver algum usuário com esse e-mail, impede o cadastro.
  if (existentes.length) {
    throw new Error('Já existe uma conta com este e-mail.');
  }

  // Cria o usuário na API (POST /usuarios) e retorna o registro criado.
  return clienteApi.enviar('usuarios', {
    // Identificador único gerado no cliente.
    id: criarIdUsuario(),
    // Nome do usuário sem espaços nas pontas.
    nome: String(nome ?? '').trim(),
    // E-mail normalizado salvo no banco.
    email: emailNormalizado,
    // Senha informada no cadastro.
    senha,
    // Data/hora de criação em formato ISO.
    criadoEm: new Date().toISOString()
  });
}
