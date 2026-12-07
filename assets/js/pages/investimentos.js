import { patterns, createFormValidator } from '../core/validation.js';
import { formatCurrency, formatPercent, normalizeTicker } from '../core/format.js';
import { bindLogout, requireSession } from '../core/session.js';
import { loadLastTicker, saveLastTicker } from '../core/storage.js';
import { listInvestimentos } from '../services/investimentos.js';
import { fetchQuote } from '../services/quotes.js';
import { hideAlert, setButtonLoading, showAlert } from '../ui/feedback.js';
import { createTableSearch } from '../ui/table-search.js';
import { renderInvestimentosRows, renderTableError } from '../ui/tables.js';

const session = requireSession();

if (session) {
  const $ = window.jQuery;
  const tbody = document.querySelector('#investimentos-tbody');
  const listFeedback = document.querySelector('#investimentos-feedback');
  const note = document.querySelector('#investimentos-note');
  const tableSearch = createTableSearch({
    input: document.querySelector('#investimentos-search'),
    clearButton: document.querySelector('#investimentos-search-clear'),
    tbody,
    colspan: 5
  });
  const quoteForm = document.querySelector('#cotacao-form');
  const quoteFeedback = document.querySelector('#cotacao-feedback');
  const quoteButton = document.querySelector('#cotacao-button');
  const tickerInput = document.querySelector('#cotacao-ativo');

  bindLogout();
  tickerInput.value = loadLastTicker();

  const clearQuote = () => {
    $('#cotacao-ativo-valor').text('—');
    $('#cotacao-ativo-nome').text('');
    $('#cotacao-preco').text('—');
    $('#cotacao-variacao').text('—').removeClass('text-success text-danger');
  };

  const renderQuote = (quote) => {
    const change = Number(quote.changePercent);
    const variationClass = Number.isFinite(change) ? (change >= 0 ? 'text-success' : 'text-danger') : '';

    $('#cotacao-ativo-valor').text(quote.symbol);
    $('#cotacao-ativo-nome').text(quote.name);
    $('#cotacao-preco').text(formatCurrency(quote.price));

    const $variation = $('#cotacao-variacao').text(formatPercent(quote.changePercent)).removeClass('text-success text-danger');

    if (variationClass) {
      $variation.addClass(variationClass);
    }
  };

  const load = async () => {
    showAlert(listFeedback, 'Carregando investimentos...', 'info');

    try {
      const investimentos = await listInvestimentos(session.id);
      renderInvestimentosRows($(tbody), investimentos);
      note.textContent = `${investimentos.length} ${investimentos.length === 1 ? 'investimento cadastrado' : 'investimentos cadastrados'}.`;
      tableSearch?.apply();
      hideAlert(listFeedback);
    } catch (error) {
      renderTableError($(tbody), 5, 'Não foi possível carregar os investimentos', 'Verifique a API local e tente novamente.');
      note.textContent = 'Não foi possível carregar os investimentos.';
      showAlert(listFeedback, error.message, 'danger');
    }
  };

  createFormValidator(
    quoteForm,
    {
      ativo: {
        required: true,
        pattern: patterns.ticker,
        patternMessage: 'Use um ticker como PETR4 ou VALE3.'
      }
    },
    async (data) => {
      const ticker = normalizeTicker(data.get('ativo'));
      saveLastTicker(ticker);
      setButtonLoading(quoteButton, true, 'Consultando...');
      showAlert(quoteFeedback, 'Consultando brapi.dev...', 'info');

      try {
        const quote = await fetchQuote(ticker);
        renderQuote(quote);
        showAlert(quoteFeedback, `Cotação de ${quote.symbol} atualizada.`, 'success');
      } catch (error) {
        clearQuote();
        showAlert(quoteFeedback, error.message, 'danger');
      } finally {
        setButtonLoading(quoteButton, false);
      }
    }
  );

  load();
}
