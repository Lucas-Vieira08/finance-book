import { api } from '../core/api.js';

function normalizeEmail(email) {
  return String(email ?? '')
    .trim()
    .toLowerCase();
}

function createUserId() {
  return globalThis.crypto?.randomUUID?.() || `user-${Date.now()}`;
}

export async function login(email, senha) {
  const normalizedEmail = normalizeEmail(email);
  const users = await api.get('usuarios', { email: normalizedEmail });
  const user = users.find((item) => normalizeEmail(item.email) === normalizedEmail);

  if (!user || user.senha !== senha) {
    throw new Error('E-mail ou senha inválidos.');
  }

  return user;
}

export async function register({ nome, email, senha }) {
  const normalizedEmail = normalizeEmail(email);
  const existing = await api.get('usuarios', { email: normalizedEmail });

  if (existing.length) {
    throw new Error('Já existe uma conta com este e-mail.');
  }

  return api.post('usuarios', {
    id: createUserId(),
    nome: String(nome ?? '').trim(),
    email: normalizedEmail,
    senha,
    criadoEm: new Date().toISOString()
  });
}
