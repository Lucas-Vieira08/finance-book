// Importa validação, sessão, serviço de autenticação e feedback visual.
import { padroes, criarValidadorFormulario } from '../core/validation.js';
import { obterRedirecionamentoSeguro, redirecionarSeAutenticado, salvarSessao } from '../core/session.js';
import { entrar } from '../services/auth.js';
import { ocultarAlerta, definirCarregamentoBotao, mostrarAlerta } from '../ui/feedback.js';

// Seleciona o formulário de login da página.
const formulario = document.querySelector('#login-form');

// Só executa a lógica se o formulário existir e o usuário não estiver autenticado.
if (formulario && !redirecionarSeAutenticado()) {
  // Seleciona a área de feedback do login.
  const feedback = document.querySelector('#login-feedback');
  // Seleciona o botão de envio do formulário.
  const botaoEnviar = formulario.querySelector('button[type="submit"]');

  // Configura a validação do formulário e a ação de envio.
  criarValidadorFormulario(
    formulario,
    // Regras de validação dos campos de login.
    {
      // Regras do campo e-mail.
      email: {
        // Campo obrigatório.
        obrigatorio: true,
        // Deve respeitar o padrão de e-mail.
        padrao: padroes.email,
        // Mensagem exibida quando o e-mail é inválido.
        mensagemPadrao: 'Informe um e-mail válido.'
      },
      // Regras do campo senha.
      senha: {
        // Campo obrigatório.
        obrigatorio: true,
        // Mensagem específica quando a senha não é informada.
        mensagemObrigatorio: 'Informe sua senha.'
      }
    },
    // Callback executado quando os campos são válidos.
    async (dadosFormulario) => {
      // Oculta alertas anteriores.
      ocultarAlerta(feedback);
      // Coloca o botão em estado de carregamento.
      definirCarregamentoBotao(botaoEnviar, true, 'Entrando...');

      try {
        // Autentica o usuário na API com e-mail e senha.
        const usuario = await entrar(dadosFormulario.get('email'), dadosFormulario.get('senha'));
        // Salva os dados do usuário na sessão.
        salvarSessao(usuario);
        // Redireciona para a página segura de origem (ou dashboard).
        location.assign(obterRedirecionamentoSeguro());
      } catch (erro) {
        // Exibe a mensagem de erro de autenticação.
        mostrarAlerta(feedback, erro.message, 'danger');
        // Restaura o botão ao estado normal.
        definirCarregamentoBotao(botaoEnviar, false);
      }
    }
  );
}
