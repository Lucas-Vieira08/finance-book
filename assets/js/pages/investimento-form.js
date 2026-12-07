import { patterns, createFormValidator } from '../core/validation.js';
import { normalizeTicker, parseCurrency, parseQuantity, todayISO } from '../core/format.js';
import { bindLogout, requireSession } from '../core/session.js';
import { createInvestimento } from '../services/investimentos.js';
import { hideAlert, setButtonLoading, showAlert } from '../ui/feedback.js';
import { applyInputMasks } from '../ui/masks.js';

const session = requireSession();

if (session) {
  bindLogout();
  applyInputMasks();

  const form = document.querySelector('#investimento-form');
  const feedback = document.querySelector('#investimento-feedback');
  const submitButton = form.querySelector('button[type="submit"]');
  const tickerInput = document.querySelector('#investimento-ativo');
  const tipoSelect = document.querySelector('#investimento-tipo');
  const dateInput = document.querySelector('#investimento-data');

  // Ações e fundos são negociados na B3 com ticker (PETR4, HGLG11); renda fixa e criptomoedas aceitam um nome livre.
  const usesTicker = (tipo) => tipo === '' || tipo === 'acoes' || tipo === 'fundos';

  const applyAtivoRules = () => {
    if (usesTicker(tipoSelect.value)) {
      tickerInput.setAttribute('pattern', '[A-Z]{4}[0-9]{1,2}');
      tickerInput.maxLength = 6;
      tickerInput.placeholder = 'Ex.: PETR4';
      tickerInput.value = normalizeTicker(tickerInput.value);
      return;
    }

    tickerInput.removeAttribute('pattern');
    tickerInput.maxLength = 40;
    tickerInput.placeholder = tipoSelect.value === 'criptomoedas' ? 'Ex.: Bitcoin' : 'Ex.: Tesouro Selic 2029';
  };

  tickerInput.addEventListener('input', () => {
    if (!usesTicker(tipoSelect.value)) {
      return;
    }

    const cursor = tickerInput.selectionStart;
    tickerInput.value = normalizeTicker(tickerInput.value);
    tickerInput.setSelectionRange(cursor, cursor);
  });

  tipoSelect.addEventListener('change', () => {
    applyAtivoRules();

    if (tickerInput.value) {
      tickerInput.dispatchEvent(new Event('blur'));
    }
  });

  applyAtivoRules();

  if (!dateInput.value) {
    dateInput.value = todayISO();
  }

  createFormValidator(
    form,
    {
      ativo: {
        required: true,
        patternMessage: 'Use um ticker como PETR4 ou HGLG11.',
        validate: (value, currentForm) => {
          const tipo = currentForm.elements.tipo.value;

          if (usesTicker(tipo)) {
            return patterns.ticker.test(normalizeTicker(value)) ? '' : 'Use um ticker como PETR4 ou HGLG11.';
          }

          return patterns.descricao.test(value) ? '' : 'Informe o nome do ativo (3 a 80 caracteres, sem símbolos especiais).';
        }
      },
      tipo: {
        required: true,
        requiredMessage: 'Selecione o tipo do investimento.'
      },
      quantidade: {
        required: true,
        validate: (value) => {
          const quantity = parseQuantity(value);
          return Number.isFinite(quantity) && quantity > 0 ? '' : 'Informe uma quantidade maior que zero.';
        }
      },
      valor: {
        required: true,
        validate: (value) => {
          const amount = parseCurrency(value);
          return Number.isFinite(amount) && amount > 0 ? '' : 'Informe um valor maior que zero.';
        }
      },
      data: {
        required: true,
        requiredMessage: 'Informe a data do investimento.'
      }
    },
    async (data) => {
      hideAlert(feedback);
      setButtonLoading(submitButton, true, 'Salvando...');

      try {
        await createInvestimento({
          usuarioId: String(session.id),
          ativo: usesTicker(data.get('tipo')) ? normalizeTicker(data.get('ativo')) : String(data.get('ativo')).trim(),
          tipo: data.get('tipo'),
          quantidade: parseQuantity(data.get('quantidade')),
          valor: parseCurrency(data.get('valor')),
          data: data.get('data'),
          criadoEm: new Date().toISOString()
        });
        showAlert(feedback, 'Investimento salvo com sucesso. Redirecionando...', 'success');
        setTimeout(() => location.assign('investimentos.html'), 700);
      } catch (error) {
        showAlert(feedback, error.message, 'danger');
        setButtonLoading(submitButton, false);
      }
    }
  );
}
