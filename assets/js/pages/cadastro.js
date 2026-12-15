// Importa validação, sessão, serviço de autenticação e feedback visual.
import { padroes, criarValidadorFormulario } from '../core/validation.js';
import { redirecionarSeAutenticado, salvarSessao } from '../core/session.js';
import { cadastrar } from '../services/auth.js';
import { ocultarAlerta, definirCarregamentoBotao, mostrarAlerta } from '../ui/feedback.js';

// Seleciona o formulário de cadastro da página.
const formulario = document.querySelector('#cadastro-form');

// Só executa a lógica se o formulário existir e o usuário ainda não estiver autenticado.
if (formulario && !redirecionarSeAutenticado()) {
  // Seleciona a área de mensagens de feedback do cadastro.
  const feedback = document.querySelector('#cadastro-feedback');
  // Seleciona o botão de envio do formulário.
  const botaoEnviar = formulario.querySelector('button[type="submit"]');

  // Configura a validação do formulário e a ação de envio.
  criarValidadorFormulario(
    formulario,
    // Regras de validação de cada campo (nomes iguais aos atributos "name" do HTML).
    {
      // Regras do campo nome.
      nome: {
        // Campo obrigatório.
        obrigatorio: true,
        // Deve respeitar o padrão de nome (letras e espaços, 3 a 80 caracteres).
        padrao: padroes.nome,
        // Mensagem exibida quando o padrão falha.
        mensagemPadrao: 'Informe um nome com pelo menos 3 caracteres.'
      },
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
        // Deve respeitar o padrão de senha (mínimo 8 caracteres, letras e números).
        padrao: padroes.senha,
        // Mensagem exibida quando a senha é fraca.
        mensagemPadrao: 'Use ao menos 8 caracteres, com letras e números.'
      },
      // Regras do campo de confirmação de senha.
      confirmar_senha: {
        // Campo obrigatório.
        obrigatorio: true,
        // Deve ser igual ao campo "senha".
        correspondeA: 'senha',
        // Mensagem exibida quando as senhas diferem.
        mensagemCorrespondencia: 'As senhas não coincidem.'
      }
    },
    // Callback executado quando todos os campos são válidos.
    async (dadosFormulario) => {
      // Oculta alertas anteriores.
      ocultarAlerta(feedback);
      // Coloca o botão em estado de carregamento.
      definirCarregamentoBotao(botaoEnviar, true, 'Criando conta...');

      try {
        // Envia o cadastro para a API com os dados do formulário.
        const usuario = await cadastrar({
          nome: dadosFormulario.get('nome'),
          email: dadosFormulario.get('email'),
          senha: dadosFormulario.get('senha')
        });
        // Salva o usuário na sessão do navegador.
        salvarSessao(usuario);
        // Redireciona para o dashboard após o cadastro.
        location.assign('dashboard.html');
      } catch (erro) {
        // Exibe a mensagem de erro retornada pela API.
        mostrarAlerta(feedback, erro.message, 'danger');
        // Restaura o botão ao estado normal.
        definirCarregamentoBotao(botaoEnviar, false);
      }
    }
  );
}
