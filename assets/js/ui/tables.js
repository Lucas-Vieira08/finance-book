// Importa os mapas de rótulos e as funções de formatação usadas na renderização das tabelas.
import { ROTULOS_CATEGORIA, ROTULOS_TIPO_INVESTIMENTO, ROTULOS_PAGAMENTO } from '../core/config.js';
import { formatarMoeda, formatarData, obterRotulo } from '../core/format.js';

// Cria uma linha de tabela com um bloco de estado vazio/erro (ícone, título, texto e link opcional).
function criarLinhaVazia(colunas, opcoes) {
  // Obtém o jQuery global.
  const $ = window.jQuery;
  // Cria a linha vazia da tabela.
  const $linha = $('<tr>').addClass('fb-empty-row');
  // Cria a célula que ocupa todas as colunas da tabela.
  const $celula = $('<td>').attr('colspan', colunas).addClass('fb-empty-cell');
  // Cria o bloco visual de estado vazio.
  const $vazio = $('<div>').addClass('fb-empty');

  // Adiciona o ícone do estado vazio.
  $vazio.append(
    $('<span>')
      .addClass('fb-empty-icon')
      .append($('<i>').addClass(`bi ${opcoes.icone}`).attr('aria-hidden', 'true'))
  );
  // Adiciona o título do estado vazio.
  $vazio.append($('<p>').addClass('fb-empty-title').text(opcoes.titulo));
  // Adiciona o texto explicativo do estado vazio.
  $vazio.append($('<p>').addClass('fb-empty-text').text(opcoes.texto));

  // Quando informado, adiciona um botão/link de ação (ex.: cadastrar novo gasto).
  if (opcoes.endereco) {
    $vazio.append($('<a>').addClass('btn btn-primary').attr('href', opcoes.endereco).text(opcoes.rotulo));
  }

  // Insere o bloco dentro da célula e a célula dentro da linha.
  $celula.append($vazio);
  $linha.append($celula);
  // Retorna a linha pronta para ser inserida no tbody.
  return $linha;
}

// Cria uma célula de tabela com data-label (usado no layout responsivo) e texto.
function criarCelula(rotulo, valor, classe = '') {
  // Obtém o jQuery global.
  const $ = window.jQuery;
  // Cria o td com rótulo, classe opcional e valor textual.
  return $('<td>').attr('data-label', rotulo).addClass(classe).text(valor);
}

// Renderiza na tabela uma mensagem de erro de carregamento.
export function renderizarErroTabela($corpoTabela, colunas, titulo, texto) {
  // Limpa o corpo da tabela e insere a linha de erro com ícone de alerta.
  $corpoTabela.empty().append(
    criarLinhaVazia(colunas, {
      icone: 'bi-exclamation-triangle',
      titulo,
      texto
    })
  );
}

// Renderiza as linhas da tabela de gastos (ou o estado vazio quando não há registros).
export function renderizarLinhasGastos($corpoTabela, gastos) {
  // Obtém o jQuery global.
  const $ = window.jQuery;
  // Limpa o conteúdo atual da tabela.
  $corpoTabela.empty();

  // Se não houver gastos, insere a linha de estado vazio com link para cadastro.
  if (!gastos.length) {
    $corpoTabela.append(
      criarLinhaVazia(5, {
        icone: 'bi-receipt',
        titulo: 'Nenhum gasto encontrado',
        texto: 'Ajuste os filtros ou registre uma nova despesa.',
        endereco: 'gasto-form.html',
        rotulo: 'Novo gasto'
      })
    );
    return;
  }

  // Percorre cada gasto retornado pela API.
  gastos.forEach((gasto) => {
    // Cria a linha do gasto.
    const $linha = $('<tr>');
    // Cria a célula de descrição com o texto do gasto ou traço.
    const $descricao = $('<td>')
      .attr('data-label', 'Descrição')
      .text(gasto.descricao || '—');

    // Se o gasto for recorrente, adiciona um selo visual ao lado da descrição.
    if (gasto.recorrente) {
      $descricao.append(' ', $('<span>').addClass('fb-chip fb-chip--success').text('Recorrente'));
    }

    // Adiciona a célula de descrição à linha.
    $linha.append($descricao);
    // Adiciona a categoria traduzida para o rótulo exibido na interface.
    $linha.append(criarCelula('Categoria', obterRotulo(ROTULOS_CATEGORIA, gasto.categoria)));
    // Adiciona o valor formatado como moeda, alinhado à direita.
    $linha.append(criarCelula('Valor', formatarMoeda(gasto.valor), 'fb-numeric'));
    // Adiciona a data formatada no padrão brasileiro.
    $linha.append(criarCelula('Data', formatarData(gasto.data)));
    // Adiciona a forma de pagamento traduzida para o rótulo correspondente.
    $linha.append(criarCelula('Pagamento', obterRotulo(ROTULOS_PAGAMENTO, gasto.formaPagamento)));
    // Insere a linha montada no corpo da tabela.
    $corpoTabela.append($linha);
  });
}

// Renderiza as linhas da tabela de investimentos (ou o estado vazio quando não há registros).
export function renderizarLinhasInvestimentos($corpoTabela, investimentos) {
  // Obtém o jQuery global.
  const $ = window.jQuery;
  // Limpa o conteúdo atual da tabela.
  $corpoTabela.empty();

  // Se não houver investimentos, insere a linha de estado vazio com link para cadastro.
  if (!investimentos.length) {
    $corpoTabela.append(
      criarLinhaVazia(5, {
        icone: 'bi-graph-up-arrow',
        titulo: 'Nenhum investimento cadastrado',
        texto: 'Adicione o primeiro ativo à sua carteira.',
        endereco: 'investimento-form.html',
        rotulo: 'Novo investimento'
      })
    );
    return;
  }

  // Percorre cada investimento retornado pela API.
  investimentos.forEach((investimento) => {
    // Cria a linha do investimento.
    const $linha = $('<tr>');
    // Adiciona a célula com o nome/ticker do ativo.
    $linha.append(criarCelula('Ativo', investimento.ativo || '—'));
    // Adiciona o tipo do investimento traduzido para o rótulo exibido.
    $linha.append(criarCelula('Tipo', obterRotulo(ROTULOS_TIPO_INVESTIMENTO, investimento.tipo)));
    // Adiciona a quantidade formatada como número inteiro no padrão brasileiro.
    $linha.append(criarCelula('Quantidade', new Intl.NumberFormat('pt-BR').format(Number(investimento.quantidade) || 0), 'fb-numeric'));
    // Adiciona o valor investido formatado como moeda.
    $linha.append(criarCelula('Valor investido', formatarMoeda(investimento.valor), 'fb-numeric'));
    // Adiciona a data do investimento formatada no padrão brasileiro.
    $linha.append(criarCelula('Data', formatarData(investimento.data)));
    // Insere a linha montada no corpo da tabela.
    $corpoTabela.append($linha);
  });
}
