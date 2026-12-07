import { patterns, createFormValidator } from '../core/validation.js';
import { parseCurrency, todayISO } from '../core/format.js';
import { bindLogout, requireSession } from '../core/session.js';
import { createGasto } from '../services/gastos.js';
import { hideAlert, setButtonLoading, showAlert } from '../ui/feedback.js';
import { applyInputMasks } from '../ui/masks.js';

const session = requireSession();

if (session) {
  bindLogout();
  applyInputMasks();

  const form = document.querySelector('#gasto-form');
  const feedback = document.querySelector('#gasto-feedback');
  const submitButton = form.querySelector('button[type="submit"]');
  const dateInput = document.querySelector('#gasto-data');

  if (!dateInput.value) {
    dateInput.value = todayISO();
  }

  createFormValidator(
    form,
    {
      descricao: {
        required: true,
        pattern: patterns.descricao,
        patternMessage: 'Use de 3 a 80 caracteres, sem símbolos especiais.'
      },
      valor: {
        required: true,
        validate: (value) => {
          const amount = parseCurrency(value);
          return Number.isFinite(amount) && amount > 0 ? '' : 'Informe um valor maior que zero.';
        }
      },
      categoria: {
        required: true,
        requiredMessage: 'Selecione uma categoria.'
      },
      data: {
        required: true,
        requiredMessage: 'Informe a data do gasto.'
      },
      formaPagamento: {
        required: true,
        requiredMessage: 'Selecione a forma de pagamento.'
      }
    },
    async (data) => {
      hideAlert(feedback);
      setButtonLoading(submitButton, true, 'Salvando...');

      try {
        await createGasto({
          usuarioId: String(session.id),
          descricao: String(data.get('descricao')).trim(),
          valor: parseCurrency(data.get('valor')),
          categoria: data.get('categoria'),
          data: data.get('data'),
          formaPagamento: data.get('formaPagamento'),
          recorrente: data.get('recorrente') === 'on',
          criadoEm: new Date().toISOString()
        });
        showAlert(feedback, 'Gasto salvo com sucesso. Redirecionando...', 'success');
        setTimeout(() => location.assign('gastos.html'), 700);
      } catch (error) {
        showAlert(feedback, error.message, 'danger');
        setButtonLoading(submitButton, false);
      }
    }
  );
}
