import { patterns, createFormValidator } from '../core/validation.js';
import { formatCurrency, normalizeTicker, parseCurrency, parseQuantity, todayISO } from '../core/format.js';
import { bindLogout, requireSession } from '../core/session.js';
import { createInvestimento } from '../services/investimentos.js';
import { fetchQuote } from '../services/quotes.js';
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

  // Cotação atual (brapi.dev): com ela, a quantidade é calculada a partir do valor investido.
  const quoteBox = document.querySelector('#investimento-cotacao');
  const quoteButton = document.querySelector('#investimento-cotacao-btn');
  const quoteInfo = document.querySelector('#investimento-cotacao-info');
  const quantityInput = document.querySelector('#investimento-quantidade');
  const valueInput = document.querySelector('#investimento-valor');
  let quote = null;

  const syncQuoteBox = () => {
    quoteBox.hidden = !usesTicker(tipoSelect.value) || tipoSelect.value === '';
    quote = null;
    quoteInfo.textContent = 'Consulte a cotação para calcular a quantidade a partir do valor investido.';
  };

  const fillQuantity = () => {
    const amount = parseCurrency(valueInput.value);

    if (quote && Number.isFinite(amount) && amount > 0) {
      quantityInput.value = new Intl.NumberFormat('pt-BR').format(Math.floor(amount / quote.price));
    }
  };

  tipoSelect.addEventListener('change', syncQuoteBox);
  tickerInput.addEventListener('input', () => {
    quote = null;
  });
  valueInput.addEventListener('input', fillQuantity);

  quoteButton.addEventListener('click', async () => {
    setButtonLoading(quoteButton, true, 'Consultando...');

    try {
      quote = await fetchQuote(tickerInput.value);
      quoteInfo.textContent = `Cotação de ${quote.symbol}: ${formatCurrency(quote.price)} por cota.`;
      fillQuantity();
    } catch (error) {
      quote = null;
      quoteInfo.textContent = `${error.message} Informe a quantidade manualmente.`;
    } finally {
      setButtonLoading(quoteButton, false);
    }
  });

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
        validate: (value, currentForm) => {
          const amount = parseCurrency(value);

          if (!Number.isFinite(amount) || amount <= 0) {
            return 'Informe um valor maior que zero.';
          }

          const quantity = parseQuantity(currentForm.elements.quantidade.value);

          if (quote && Number.isFinite(quantity) && quantity * quote.price > amount) {
            const max = Math.floor(amount / quote.price);
            return `Com a cotação de ${formatCurrency(quote.price)}, ${formatCurrency(amount)} compram no máximo ${max} cota(s).`;
          }

          return '';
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
        location.assign('investimentos.html');
      } catch (error) {
        showAlert(feedback, error.message, 'danger');
        setButtonLoading(submitButton, false);
      }
    }
  );
}
