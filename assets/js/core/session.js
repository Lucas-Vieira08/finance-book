// Importa as páginas permitidas e as chaves de armazenamento da configuração.
import { DESTINOS_PERMITIDOS, CHAVES_ARMAZENAMENTO } from './config.js';

// Lê a sessão do usuário armazenada no sessionStorage.
export function obterSessao() {
  try {
    // Busca o texto JSON salvo sob a chave de sessão.
    const bruto = sessionStorage.getItem(CHAVES_ARMAZENAMENTO.sessao);
    // Converte o JSON em objeto quando existe; caso contrário, retorna null.
    return bruto ? JSON.parse(bruto) : null;
  } catch {
    // Em caso de JSON inválido ou erro de acesso, considera que não há sessão.
    return null;
  }
}

// Salva os dados essenciais do usuário autenticado no sessionStorage.
export function salvarSessao(usuario) {
  // Grava a sessão serializada em JSON.
  sessionStorage.setItem(
    CHAVES_ARMAZENAMENTO.sessao,
    // Mantém apenas id, nome e e-mail, sempre com o id em texto.
    JSON.stringify({
      id: String(usuario.id),
      nome: usuario.nome,
      email: usuario.email
    })
  );
}

// Remove a sessão do sessionStorage (logout).
export function limparSessao() {
  // Apaga a chave de sessão.
  sessionStorage.removeItem(CHAVES_ARMAZENAMENTO.sessao);
}

// Garante que o usuário esteja logado; caso contrário, redireciona para o login.
export function exigirSessao() {
  // Tenta obter a sessão atual.
  const sessao = obterSessao();

  // Se não houver sessão, redireciona para o login.
  if (!sessao) {
    // Monta o caminho da página atual (arquivo + query string) para retornar depois do login.
    const paginaAtual = `${location.pathname.split('/').pop() || 'dashboard.html'}${location.search}`;
    // Redireciona para o login carregando a página de origem como parâmetro.
    location.replace(`login.html?redirect=${encodeURIComponent(paginaAtual)}`);
    // Sinaliza que não há sessão válida.
    return null;
  }

  // Retorna a sessão encontrada.
  return sessao;
}

// Redireciona usuários já autenticados para o dashboard (evita acessar login/cadastro logado).
export function redirecionarSeAutenticado() {
  // Se existir sessão ativa, envia o usuário ao dashboard.
  if (obterSessao()) {
    location.replace('dashboard.html');
    // Informa que o redirecionamento ocorreu.
    return true;
  }

  // Informa que o usuário não está autenticado.
  return false;
}

// Obtém um destino de redirecionamento seguro a partir do parâmetro "redirect" da URL.
export function obterRedirecionamentoSeguro() {
  // Lê os parâmetros da query string atual.
  const parametros = new URLSearchParams(location.search);
  // Captura o valor do parâmetro "redirect".
  const destino = parametros.get('redirect');
  // Retorna o destino somente se estiver na lista de páginas permitidas; senão, o dashboard.
  return DESTINOS_PERMITIDOS.includes(destino) ? destino : 'dashboard.html';
}

// Associa o clique nos links de saída (que levam ao login) à limpeza da sessão.
export function vincularLogout() {
  // Seleciona todos os links de login da barra de navegação.
  document.querySelectorAll('.fb-navbar a[href="login.html"]').forEach((link) => {
    // Ao clicar no link, limpa a sessão antes de navegar.
    link.addEventListener('click', () => limparSessao());
  });
}
