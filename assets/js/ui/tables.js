import { CATEGORY_LABELS, INVESTMENT_TYPE_LABELS, PAYMENT_LABELS } from '../core/config.js';
import { formatCurrency, formatDate, labelFor } from '../core/format.js';

function createEmptyRow(colspan, options) {
  const $ = window.jQuery;
  const $row = $('<tr>').addClass('fb-empty-row');
  const $cell = $('<td>').attr('colspan', colspan).addClass('fb-empty-cell');
  const $empty = $('<div>').addClass('fb-empty');

  $empty.append(
    $('<span>')
      .addClass('fb-empty-icon')
      .append($('<i>').addClass(`bi ${options.icon}`).attr('aria-hidden', 'true'))
  );
  $empty.append($('<p>').addClass('fb-empty-title').text(options.title));
  $empty.append($('<p>').addClass('fb-empty-text').text(options.text));

  if (options.href) {
    $empty.append($('<a>').addClass('btn btn-primary').attr('href', options.href).text(options.label));
  }

  $cell.append($empty);
  $row.append($cell);
  return $row;
}

function createCell(label, value, className = '') {
  const $ = window.jQuery;
  return $('<td>').attr('data-label', label).addClass(className).text(value);
}

export function renderTableError($tbody, colspan, title, text) {
  $tbody.empty().append(
    createEmptyRow(colspan, {
      icon: 'bi-exclamation-triangle',
      title,
      text
    })
  );
}

export function renderGastosRows($tbody, gastos) {
  const $ = window.jQuery;
  $tbody.empty();

  if (!gastos.length) {
    $tbody.append(
      createEmptyRow(5, {
        icon: 'bi-receipt',
        title: 'Nenhum gasto encontrado',
        text: 'Ajuste os filtros ou registre uma nova despesa.',
        href: 'gasto-form.html',
        label: 'Novo gasto'
      })
    );
    return;
  }

  gastos.forEach((gasto) => {
    const $row = $('<tr>');
    const $descricao = $('<td>')
      .attr('data-label', 'Descrição')
      .text(gasto.descricao || '—');

    if (gasto.recorrente) {
      $descricao.append(' ', $('<span>').addClass('fb-chip fb-chip--success').text('Recorrente'));
    }

    $row.append($descricao);
    $row.append(createCell('Categoria', labelFor(CATEGORY_LABELS, gasto.categoria)));
    $row.append(createCell('Valor', formatCurrency(gasto.valor), 'fb-numeric'));
    $row.append(createCell('Data', formatDate(gasto.data)));
    $row.append(createCell('Pagamento', labelFor(PAYMENT_LABELS, gasto.formaPagamento)));
    $tbody.append($row);
  });
}

export function renderInvestimentosRows($tbody, investimentos) {
  const $ = window.jQuery;
  $tbody.empty();

  if (!investimentos.length) {
    $tbody.append(
      createEmptyRow(5, {
        icon: 'bi-graph-up-arrow',
        title: 'Nenhum investimento cadastrado',
        text: 'Adicione o primeiro ativo à sua carteira.',
        href: 'investimento-form.html',
        label: 'Novo investimento'
      })
    );
    return;
  }

  investimentos.forEach((investimento) => {
    const $row = $('<tr>');
    $row.append(createCell('Ativo', investimento.ativo || '—'));
    $row.append(createCell('Tipo', labelFor(INVESTMENT_TYPE_LABELS, investimento.tipo)));
    $row.append(createCell('Quantidade', new Intl.NumberFormat('pt-BR').format(Number(investimento.quantidade) || 0), 'fb-numeric'));
    $row.append(createCell('Valor investido', formatCurrency(investimento.valor), 'fb-numeric'));
    $row.append(createCell('Data', formatDate(investimento.data)));
    $tbody.append($row);
  });
}
