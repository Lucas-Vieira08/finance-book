import { CATEGORY_LABELS } from '../core/config.js';
import { formatCurrency, labelFor } from '../core/format.js';
import { bindLogout, requireSession } from '../core/session.js';
import { listGastos } from '../services/gastos.js';
import { listInvestimentos } from '../services/investimentos.js';
import { hideAlert, showAlert } from '../ui/feedback.js';

const session = requireSession();

if (session) {
  const $ = window.jQuery;
  const feedback = document.querySelector('#dashboard-feedback');
  const chart = document.querySelector('#gastos-categoria-chart');
  const rootStyles = getComputedStyle(document.documentElement);
  const colors = ['--fb-primary', '--fb-secondary', '--fb-warning-text', '--fb-neutral-text', '--fb-error'].map((token) =>
    rootStyles.getPropertyValue(token).trim()
  );

  bindLogout();

  const toAmount = (value) => {
    const amount = Number(value);
    return Number.isFinite(amount) ? amount : 0;
  };

  const renderCategorias = (gastos) => {
    const totals = gastos.reduce((accumulator, gasto) => {
      const amount = toAmount(gasto.valor);

      if (amount <= 0) {
        return accumulator;
      }

      const key = gasto.categoria || 'outros';
      accumulator[key] = (accumulator[key] || 0) + amount;
      return accumulator;
    }, {});
    const entries = Object.entries(totals)
      .filter(([, value]) => value > 0)
      .sort((a, b) => b[1] - a[1]);

    $(chart).empty();

    if (!entries.length) {
      $(chart).append(
        $('<div>')
          .append($('<div>').addClass('fb-chart-donut').attr('aria-hidden', 'true'))
          .append($('<p>').addClass('fb-empty-title').text('Sem dados para exibir'))
          .append($('<p>').addClass('fb-empty-text').text('A distribuição por categoria aparecerá quando houver gastos cadastrados.'))
      );
      return;
    }

    const total = entries.reduce((sum, [, value]) => sum + value, 0);
    let cursor = 0;
    const stops = entries.map(([, value], index) => {
      const start = cursor;
      cursor += (value / total) * 100;
      return `${colors[index % colors.length]} ${start}% ${cursor}%`;
    });
    const $donut = $('<div>')
      .addClass('fb-chart-donut')
      .attr('aria-hidden', 'true')
      .css('border', '0')
      .css(
        'background',
        `radial-gradient(circle at center, var(--fb-surface) 0 52%, transparent 53%), conic-gradient(${stops.join(', ')})`
      );
    const $legend = $('<ul>').addClass('fb-chart-legend').attr('aria-label', 'Gastos por categoria');

    entries.forEach(([key, value], index) => {
      const $item = $('<li>');
      $item.append(
        $('<span>')
          .addClass('fb-chart-dot')
          .css('background-color', colors[index % colors.length])
          .attr('aria-hidden', 'true')
      );
      $item.append(document.createTextNode(` ${labelFor(CATEGORY_LABELS, key)} `));
      $item.append($('<strong>').text(formatCurrency(value)));
      $legend.append($item);
    });

    $(chart).append(
      $('<div>')
        .append($donut)
        .append(
          $('<p>')
            .addClass('fb-empty-title')
            .text(`Total: ${formatCurrency(total)}`)
        )
        .append($legend)
    );
  };

  const load = async () => {
    try {
      const [gastos, investimentos] = await Promise.all([listGastos(session.id), listInvestimentos(session.id)]);
      const totalGastos = gastos.reduce((sum, item) => sum + toAmount(item.valor), 0);
      const totalInvestido = investimentos.reduce((sum, item) => sum + toAmount(item.valor), 0);

      $('#stat-total-gastos').text(formatCurrency(totalGastos));
      $('#stat-total-investido').text(formatCurrency(totalInvestido));
      $('#stat-ativos').text(investimentos.length);
      renderCategorias(gastos);
      hideAlert(feedback);
    } catch (error) {
      showAlert(feedback, error.message, 'danger');
    }
  };

  load();
}
