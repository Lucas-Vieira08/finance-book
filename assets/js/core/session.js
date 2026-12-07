import { ALLOWED_REDIRECTS, STORAGE_KEYS } from './config.js';

export function getSession() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEYS.session);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveSession(user) {
  sessionStorage.setItem(
    STORAGE_KEYS.session,
    JSON.stringify({
      id: String(user.id),
      nome: user.nome,
      email: user.email
    })
  );
}

export function clearSession() {
  sessionStorage.removeItem(STORAGE_KEYS.session);
}

export function requireSession() {
  const session = getSession();

  if (!session) {
    const currentPage = `${location.pathname.split('/').pop() || 'dashboard.html'}${location.search}`;
    location.replace(`login.html?redirect=${encodeURIComponent(currentPage)}`);
    return null;
  }

  return session;
}

export function redirectIfAuthenticated() {
  if (getSession()) {
    location.replace('dashboard.html');
    return true;
  }

  return false;
}

export function getSafeRedirect() {
  const params = new URLSearchParams(location.search);
  const target = params.get('redirect');
  return ALLOWED_REDIRECTS.includes(target) ? target : 'dashboard.html';
}

export function bindLogout() {
  document.querySelectorAll('.fb-navbar a[href="login.html"]').forEach((link) => {
    link.addEventListener('click', () => clearSession());
  });
}
