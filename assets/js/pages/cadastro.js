import { patterns, createFormValidator } from '../core/validation.js';
import { redirectIfAuthenticated, saveSession } from '../core/session.js';
import { register } from '../services/auth.js';
import { hideAlert, setButtonLoading, showAlert } from '../ui/feedback.js';

const form = document.querySelector('#cadastro-form');

if (form && !redirectIfAuthenticated()) {
  const feedback = document.querySelector('#cadastro-feedback');
  const submitButton = form.querySelector('button[type="submit"]');

  createFormValidator(
    form,
    {
      nome: {
        required: true,
        pattern: patterns.nome,
        patternMessage: 'Informe um nome com pelo menos 3 caracteres.'
      },
      email: {
        required: true,
        pattern: patterns.email,
        patternMessage: 'Informe um e-mail válido.'
      },
      senha: {
        required: true,
        pattern: patterns.senha,
        patternMessage: 'Use ao menos 8 caracteres, com letras e números.'
      },
      confirmar_senha: {
        required: true,
        matches: 'senha',
        matchesMessage: 'As senhas não coincidem.'
      }
    },
    async (data) => {
      hideAlert(feedback);
      setButtonLoading(submitButton, true, 'Criando conta...');

      try {
        const user = await register({
          nome: data.get('nome'),
          email: data.get('email'),
          senha: data.get('senha')
        });
        saveSession(user);
        location.assign('dashboard.html');
      } catch (error) {
        showAlert(feedback, error.message, 'danger');
        setButtonLoading(submitButton, false);
      }
    }
  );
}
