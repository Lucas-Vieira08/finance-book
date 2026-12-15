// Remove acentos e converte o texto para minúsculas, facilitando a comparação na busca.
const normalizarTexto = (valor) =>
  // Converte para texto (tratando nulo/indefinido) para então normalizar.
  String(valor ?? '')
    // Decompõe caracteres acentuados em letra base + acento.
    .normalize('NFD')
    // Remove os sinais diacríticos (acentos, cedilha etc.).
    .replace(/\p{Diacritic}/gu, '')
    // Converte tudo para minúsculas.
    .toLowerCase();

// Cria a busca em tempo real da tabela, filtrando as linhas pelo texto digitado.
export function criarBuscaTabela({ campoBusca, botaoLimpar, corpoTabela, colunas = 5 }) {
  // Obtém o jQuery global.
  const $ = window.jQuery;

  // Sem jQuery, campo de busca ou corpo da tabela não é possível montar a busca.
  if (!$ || !campoBusca || !corpoTabela) {
    return null;
  }

  // Envolve os elementos em objetos jQuery para manipulação.
  const $campoBusca = $(campoBusca);
  const $botaoLimpar = botaoLimpar ? $(botaoLimpar) : null;
  const $corpoTabela = $(corpoTabela);

  // Retorna as linhas de dados da tabela, ignorando a linha de estado vazio.
  const obterLinhas = () => $corpoTabela.children('tr').not('.fb-empty-row');

  // Remove a linha de "nenhum resultado" criada pela busca, se existir.
  const removerResultadoVazio = () => $corpoTabela.children('tr.fb-search-empty').remove();

  // Cria e insere na tabela a linha "Nenhum resultado encontrado".
  const adicionarResultadoVazio = () => {
    // Cria o bloco visual de estado vazio.
    const $vazio = $('<div>').addClass('fb-empty');

    // Monta ícone, título e texto do estado vazio.
    $vazio.append(
      $('<span>').addClass('fb-empty-icon').append($('<i>').addClass('bi bi-search').attr('aria-hidden', 'true')),
      $('<p>').addClass('fb-empty-title').text('Nenhum resultado encontrado'),
      $('<p>').addClass('fb-empty-text').text('Tente outro termo ou limpe a busca.')
    );

    // Cria uma linha de tabela ocupando todas as colunas e insere o bloco vazio.
    $corpoTabela.append(
      $('<tr>').addClass('fb-empty-row fb-search-empty').append($('<td>').attr('colspan', colunas).addClass('fb-empty-cell').append($vazio))
    );
  };

  // Aplica o filtro da busca às linhas da tabela.
  const aplicar = () => {
    // Normaliza o termo digitado no campo de busca.
    const termo = normalizarTexto($campoBusca.val());
    // Obtém as linhas de dados atuais.
    const $linhas = obterLinhas();

    // Limpa eventual linha de resultado vazio antes de recalcular.
    removerResultadoVazio();

    // Se o termo estiver vazio, exibe todas as linhas e encerra.
    if (!termo) {
      $linhas.removeClass('d-none');
      return;
    }

    // Sem linhas para filtrar, não há o que fazer.
    if (!$linhas.length) {
      return;
    }

    // Contador de linhas que correspondem ao termo.
    let correspondencias = 0;

    // Percorre cada linha da tabela.
    $linhas.each((_, linha) => {
      // Verifica se o texto normalizado da linha contém o termo buscado.
      const linhaCorresponde = normalizarTexto($(linha).text()).includes(termo);
      // Oculta a linha quando não corresponde ao termo.
      $(linha).toggleClass('d-none', !linhaCorresponde);

      // Incrementa o contador quando a linha corresponde.
      if (linhaCorresponde) {
        correspondencias += 1;
      }
    });

    // Se nenhuma linha correspondeu, exibe a linha de estado vazio.
    if (!correspondencias) {
      adicionarResultadoVazio();
    }
  };

  // Limpa o campo de busca e reaplica o filtro.
  const limpar = () => {
    // Esvazia o valor digitado.
    $campoBusca.val('');
    // Dispara o evento de input para reaplicar o filtro.
    $campoBusca.trigger('input');
    // Devolve o foco ao campo de busca.
    $campoBusca.trigger('focus');
  };

  // Reaplica a busca sempre que o usuário digita ou dispara o evento de busca.
  $campoBusca.on('input search', aplicar);

  // Se existir botão de limpar, associa o clique à função de limpeza.
  if ($botaoLimpar) {
    $botaoLimpar.on('click', limpar);
  }

  // Aplica a busca uma vez ao inicializar (para refletir valor pré-preenchido).
  aplicar();

  // Expõe as funções para uso externo (ex.: reaplicar após recarregar a tabela).
  return { aplicar, limpar };
}
