import { patterns, createFormValidator } from '../core/validation.js';
import { getSafeRedirect, redirectIfAuthenticated, saveSession } from '../core/session.js';
import { login } from '../services/auth.js';
import { hideAlert, setButtonLoading, showAlert } from '../ui/feedback.js';

const form = document.querySelector('#login-form');

if (form && !redirectIfAuthenticated()) {
  const feedback = document.querySelector('#login-feedback');
  const submitButton = form.querySelector('button[type="submit"]');

  createFormValidator(
    form,
    {
      email: {
        required: true,
        pattern: patterns.email,
        patternMessage: 'Informe um e-mail válido.'
      },
      senha: {
        required: true,
        requiredMessage: 'Informe sua senha.'
      }
    },
    async (data) => {
      hideAlert(feedback);
      setButtonLoading(submitButton, true, 'Entrando...');

      try {
        const user = await login(data.get('email'), data.get('senha'));
        saveSession(user);
        location.assign(getSafeRedirect());
      } catch (error) {
        showAlert(feedback, error.message, 'danger');
        setButtonLoading(submitButton, false);
      }
    }
  );
}
