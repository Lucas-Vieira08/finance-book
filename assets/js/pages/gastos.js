import { bindLogout, requireSession } from '../core/session.js';
import { clearGastoFilters, loadGastoFilters, saveGastoFilters } from '../core/storage.js';
import { listGastos } from '../services/gastos.js';
import { hideAlert, showAlert } from '../ui/feedback.js';
import { createTableSearch } from '../ui/table-search.js';
import { renderGastosRows, renderTableError } from '../ui/tables.js';

const session = requireSession();

if (session) {
  const $ = window.jQuery;
  const form = document.querySelector('#filtros-form');
  const feedback = document.querySelector('#gastos-feedback');
  const note = document.querySelector('#gastos-note');
  const tbody = document.querySelector('#gastos-tbody');
  const clearButton = document.querySelector('#btn-limpar');
  const tableSearch = createTableSearch({
    input: document.querySelector('#gastos-search'),
    clearButton: document.querySelector('#gastos-search-clear'),
    tbody,
    colspan: 5
  });
  const storedFilters = loadGastoFilters();

  bindLogout();
  form.elements.categoria.value = storedFilters.categoria || '';
  form.elements.de.value = storedFilters.de || '';
  form.elements.ate.value = storedFilters.ate || '';

  const readFilters = () => ({
    categoria: form.elements.categoria.value,
    de: form.elements.de.value,
    ate: form.elements.ate.value
  });

  const hasInvalidRange = (filters) => Boolean(filters.de && filters.ate && filters.de > filters.ate);

  const showInvalidRange = () => {
    renderTableError($(tbody), 5, 'Período inválido', 'A data inicial não pode ser posterior à data final.');
    note.textContent = 'Ajuste o período para carregar os gastos.';
    showAlert(feedback, 'A data inicial não pode ser posterior à data final.', 'danger');
  };

  const load = async () => {
    const filters = readFilters();

    if (hasInvalidRange(filters)) {
      showInvalidRange();
      return;
    }

    showAlert(feedback, 'Carregando gastos...', 'info');

    try {
      const gastos = await listGastos(session.id, filters);
      renderGastosRows($(tbody), gastos);
      note.textContent = `${gastos.length} ${gastos.length === 1 ? 'gasto encontrado' : 'gastos encontrados'}.`;
      tableSearch?.apply();
      hideAlert(feedback);
    } catch (error) {
      renderTableError($(tbody), 5, 'Não foi possível carregar os gastos', 'Verifique a API local e tente novamente.');
      note.textContent = 'Não foi possível carregar os gastos.';
      showAlert(feedback, error.message, 'danger');
    }
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const filters = readFilters();

    if (hasInvalidRange(filters)) {
      showInvalidRange();
      return;
    }

    saveGastoFilters(filters);
    load();
  });

  clearButton.addEventListener('click', (event) => {
    event.preventDefault();
    form.reset();
    clearGastoFilters();
    load();
  });

  load();
}
