const currencyFormatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL'
});

const dateFormatter = new Intl.DateTimeFormat('pt-BR', {
  timeZone: 'UTC'
});

const percentFormatter = new Intl.NumberFormat('pt-BR', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
});

export function formatCurrency(value) {
  const number = Number(value);
  return currencyFormatter.format(Number.isFinite(number) ? number : 0);
}

export function formatDate(value) {
  if (!value) {
    return '—';
  }

  const date = new Date(`${value}T00:00:00Z`);
  return Number.isNaN(date.getTime()) ? '—' : dateFormatter.format(date);
}

export function formatPercent(value) {
  const number = Number(value);

  if (!Number.isFinite(number)) {
    return '—';
  }

  return `${number > 0 ? '+' : ''}${percentFormatter.format(number)}%`;
}

export function parseCurrency(value) {
  if (typeof value === 'number') {
    return value;
  }

  const raw = String(value ?? '').trim();

  if (!raw) {
    return Number.NaN;
  }

  const normalized = raw.includes(',') ? raw.replace(/\./g, '').replace(',', '.') : raw.replace(/\.(?=\d{3}(?:\D|$))/g, '');

  const number = Number.parseFloat(normalized);
  return Number.isFinite(number) ? number : Number.NaN;
}

export function parseQuantity(value) {
  const number = parseCurrency(value);
  return Number.isFinite(number) ? Math.trunc(number) : Number.NaN;
}

export function labelFor(labels, key) {
  return labels[key] || key || '—';
}

export function normalizeTicker(value) {
  return String(value ?? '')
    .trim()
    .toUpperCase();
}

export function todayISO() {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}
