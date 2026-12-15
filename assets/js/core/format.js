// Formatador de valores monetários no padrão brasileiro (R$).
const formatadorMoeda = new Intl.NumberFormat('pt-BR', {
  // Define que o formato será de moeda.
  style: 'currency',
  // Define o código da moeda brasileira.
  currency: 'BRL'
});

// Formatador de datas no padrão brasileiro (dd/mm/aaaa).
const formatadorData = new Intl.DateTimeFormat('pt-BR', {
  // Interpreta as datas no fuso UTC para evitar deslocamento de um dia.
  timeZone: 'UTC'
});

// Formatador numérico para porcentagens com duas casas decimais.
const formatadorPorcentagem = new Intl.NumberFormat('pt-BR', {
  // Mínimo de duas casas decimais.
  minimumFractionDigits: 2,
  // Máximo de duas casas decimais.
  maximumFractionDigits: 2
});

// Formata um valor numérico como moeda brasileira; valores inválidos viram R$ 0,00.
export function formatarMoeda(valor) {
  // Converte o valor recebido para número.
  const numero = Number(valor);
  // Formata o número se for finito; caso contrário, formata zero.
  return formatadorMoeda.format(Number.isFinite(numero) ? numero : 0);
}

// Formata uma data ISO (aaaa-mm-dd) para o padrão brasileiro; retorna "—" se inválida/vazia.
export function formatarData(valor) {
  // Retorna traço quando nenhuma data foi informada.
  if (!valor) {
    return '—';
  }

  // Cria a data acrescentando o horário e forçando interpretação em UTC.
  const data = new Date(`${valor}T00:00:00Z`);
  // Se a data for inválida retorna traço; senão aplica o formatador brasileiro.
  return Number.isNaN(data.getTime()) ? '—' : formatadorData.format(data);
}

// Formata uma variação percentual, adicionando "+" para valores positivos.
export function formatarPorcentagem(valor) {
  // Converte o valor recebido para número.
  const numero = Number(valor);

  // Valores não numéricos são exibidos como traço.
  if (!Number.isFinite(numero)) {
    return '—';
  }

  // Monta o sinal positivo (quando aplicável), o número formatado e o símbolo de porcentagem.
  return `${numero > 0 ? '+' : ''}${formatadorPorcentagem.format(numero)}%`;
}

// Converte texto mascarado (ex.: "1.234,56") ou número em um valor numérico real.
export function converterParaNumero(valor) {
  // Se já for número, retorna diretamente.
  if (typeof valor === 'number') {
    return valor;
  }

  // Transforma a entrada em texto, remove espaços das pontas e trata nulo/indefinido.
  const textoBruto = String(valor ?? '').trim();

  // Texto vazio resulta em NaN (valor numérico inválido).
  if (!textoBruto) {
    return Number.NaN;
  }

  // Se contém vírgula decimal, remove pontos de milhar e troca a vírgula por ponto;
  // caso contrário, remove pontos que representem separadores de milhar.
  const normalizado = textoBruto.includes(',')
    ? textoBruto.replace(/\./g, '').replace(',', '.')
    : textoBruto.replace(/\.(?=\d{3}(?:\D|$))/g, '');

  // Converte o texto normalizado em número de ponto flutuante.
  const numero = Number.parseFloat(normalizado);
  // Retorna o número se válido ou NaN caso contrário.
  return Number.isFinite(numero) ? numero : Number.NaN;
}

// Converte um valor em quantidade inteira (usada para cotas de investimentos).
export function converterParaQuantidade(valor) {
  // Reaproveita a conversão numérica usada para moeda.
  const numero = converterParaNumero(valor);
  // Trunca as casas decimais quando o número é válido; caso contrário, devolve NaN.
  return Number.isFinite(numero) ? Math.trunc(numero) : Number.NaN;
}

// Obtém o texto de exibição de uma chave em um mapa de rótulos, com fallback para a própria chave ou traço.
export function obterRotulo(rotulos, chave) {
  // Prioriza o rótulo cadastrado; se não houver, usa a chave ou "—".
  return rotulos[chave] || chave || '—';
}

// Padroniza o ticker: remove espaços das pontas e converte para letras maiúsculas.
export function normalizarTicker(valor) {
  // Converte para texto, trata nulo/indefinido, remove espaços e coloca em maiúsculas.
  return String(valor ?? '')
    .trim()
    .toUpperCase();
}

// Retorna a data atual local no formato ISO aaaa-mm-dd, usado como valor inicial de datas.
export function obterDataAtualISO() {
  // Captura o instante atual.
  const agora = new Date();
  // Ajusta o horário para compensar o fuso local e evitar virada de dia incorreta.
  const local = new Date(agora.getTime() - agora.getTimezoneOffset() * 60000);
  // Extrai apenas a parte da data (aaaa-mm-dd).
  return local.toISOString().slice(0, 10);
}
