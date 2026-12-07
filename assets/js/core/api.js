import { API_BASE_URL } from './config.js';

function buildQuery(params = {}) {
  const query = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== '' && value !== null && value !== undefined) {
      query.set(key, String(value));
    }
  });

  const serialized = query.toString();
  return serialized ? `?${serialized}` : '';
}

async function request(path, options = {}) {
  let response;

  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {})
      }
    });
  } catch {
    throw new Error('Não foi possível conectar à API local. Execute "npm start" e tente novamente.');
  }

  if (!response.ok) {
    let message = `Erro ${response.status} ao acessar a API local.`;

    try {
      const body = await response.json();
      message = body.message || message;
    } catch {
      message = `Erro ${response.status} ao acessar a API local.`;
    }

    throw new Error(message);
  }

  if (response.status === 204) {
    return null;
  }

  const text = await response.text();
  return text ? JSON.parse(text) : null;
}

export const api = {
  get(collection, params) {
    return request(`/${collection}${buildQuery(params)}`);
  },
  post(collection, data) {
    return request(`/${collection}`, {
      method: 'POST',
      body: JSON.stringify(data)
    });
  }
};
