// Importa configuração, formatação, sessão, serviços de dados e feedback visual.
import { ROTULOS_CATEGORIA } from '../core/config.js';
import { formatarMoeda, obterRotulo } from '../core/format.js';
import { vincularLogout, exigirSessao } from '../core/session.js';
import { listarGastos } from '../services/gastos.js';
import { listarInvestimentos } from '../services/investimentos.js';
import { ocultarAlerta, mostrarAlerta } from '../ui/feedback.js';

// Exige sessão ativa; se não houver, redireciona para o login.
const sessao = exigirSessao();

// Executa o carregamento do dashboard apenas se houver sessão.
if (sessao) {
  // Obtém o jQuery global.
  const $ = window.jQuery;
  // Seleciona a área de feedback do dashboard.
  const feedback = document.querySelector('#dashboard-feedback');
  // Seleciona o container do gráfico de gastos por categoria.
  const grafico = document.querySelector('#gastos-categoria-chart');
  // Obtém os estilos computados do elemento raiz para ler as variáveis CSS de cor.
  const estilosRaiz = getComputedStyle(document.documentElement);
  // Lê as cores do tema (variáveis CSS) para usar no gráfico.
  const cores = ['--fb-primary', '--fb-secondary', '--fb-warning-text', '--fb-neutral-text', '--fb-error'].map((token) =>
    estilosRaiz.getPropertyValue(token).trim()
  );

  // Associa o logout aos links de saída da navegação.
  vincularLogout();

  // Converte um valor em número seguro (retorna 0 para valores inválidos).
  const converterParaValor = (valor) => {
    // Converte o valor recebido para número.
    const quantia = Number(valor);
    // Retorna o número se for finito; caso contrário, retorna 0.
    return Number.isFinite(quantia) ? quantia : 0;
  };

  // Desenha o gráfico de rosca e a legenda com os gastos agrupados por categoria.
  const renderizarCategorias = (gastos) => {
    // Soma os valores dos gastos por categoria em um objeto acumulador.
    const totais = gastos.reduce((acumulador, gasto) => {
      // Converte o valor do gasto em número seguro.
      const quantia = converterParaValor(gasto.valor);

      // Ignora gastos sem valor positivo.
      if (quantia <= 0) {
        return acumulador;
      }

      // Usa a categoria do gasto ou "outros" quando não informada.
      const chave = gasto.categoria || 'outros';
      // Acumula o valor na categoria correspondente.
      acumulador[chave] = (acumulador[chave] || 0) + quantia;
      // Retorna o acumulador para a próxima iteração.
      return acumulador;
    }, {});
    // Converte o objeto em pares [categoria, total], filtra positivos e ordena do maior para o menor.
    const entradas = Object.entries(totais)
      .filter(([, valor]) => valor > 0)
      .sort((a, b) => b[1] - a[1]);

    // Limpa o container do gráfico antes de renderizar.
    $(grafico).empty();

    // Sem dados: exibe estado vazio com rosca apagada e mensagem.
    if (!entradas.length) {
      $(grafico).append(
        $('<div>')
          .append($('<div>').addClass('fb-chart-donut').attr('aria-hidden', 'true'))
          .append($('<p>').addClass('fb-empty-title').text('Sem dados para exibir'))
          .append($('<p>').addClass('fb-empty-text').text('A distribuição por categoria aparecerá quando houver gastos cadastrados.'))
      );
      return;
    }

    // Soma o total geral de todos os gastos considerados.
    const total = entradas.reduce((soma, [, valor]) => soma + valor, 0);
    // Controla a posição percentual acumulada na rosca (início de cada segmento).
    let cursor = 0;
    // Monta os segmentos do conic-gradient proporcionais ao valor de cada categoria.
    const segmentos = entradas.map(([, valor], indice) => {
      // Guarda o início percentual do segmento atual.
      const inicio = cursor;
      // Avança o cursor com a fração percentual desta categoria.
      cursor += (valor / total) * 100;
      // Retorna o trecho do gradiente: cor, início% e fim%.
      return `${cores[indice % cores.length]} ${inicio}% ${cursor}%`;
    });
    // Cria o elemento visual da rosca com recorte central.
    const $rosca = $('<div>')
      .addClass('fb-chart-donut')
      .attr('aria-hidden', 'true')
      .css('border', '0')
      .css(
        'background',
        `radial-gradient(circle at center, var(--fb-surface) 0 52%, transparent 53%), conic-gradient(${segmentos.join(', ')})`
      );
    // Cria a lista de legenda do gráfico.
    const $legenda = $('<ul>').addClass('fb-chart-legend').attr('aria-label', 'Gastos por categoria');

    // Para cada categoria, adiciona um item na legenda com cor, nome e valor.
    entradas.forEach(([chave, valor], indice) => {
      // Cria o item de legenda.
      const $item = $('<li>');
      // Adiciona o marcador colorido correspondente ao segmento.
      $item.append(
        $('<span>')
          .addClass('fb-chart-dot')
          .css('background-color', cores[indice % cores.length])
          .attr('aria-hidden', 'true')
      );
      // Adiciona o nome traduzido da categoria.
      $item.append(document.createTextNode(` ${obterRotulo(ROTULOS_CATEGORIA, chave)} `));
      // Adiciona o valor total formatado em moeda.
      $item.append($('<strong>').text(formatarMoeda(valor)));
      // Insere o item na legenda.
      $legenda.append($item);
    });

    // Insere no container o gráfico, o texto com o total e a legenda.
    $(grafico).append(
      $('<div>')
        .append($rosca)
        .append(
          $('<p>')
            .addClass('fb-empty-title')
            .text(`Total: ${formatarMoeda(total)}`)
        )
        .append($legenda)
    );
  };

  // Carrega gastos e investimentos da API e atualiza os cards e o gráfico.
  const carregar = async () => {
    try {
      // Faz as duas buscas em paralelo para o usuário logado.
      const [gastos, investimentos] = await Promise.all([listarGastos(sessao.id), listarInvestimentos(sessao.id)]);
      // Soma o valor total dos gastos.
      const totalGastos = gastos.reduce((soma, item) => soma + converterParaValor(item.valor), 0);
      // Soma o valor total investido.
      const totalInvestido = investimentos.reduce((soma, item) => soma + converterParaValor(item.valor), 0);

      // Atualiza o card de total de gastos com moeda formatada.
      $('#stat-total-gastos').text(formatarMoeda(totalGastos));
      // Atualiza o card de total investido com moeda formatada.
      $('#stat-total-investido').text(formatarMoeda(totalInvestido));
      // Atualiza o card de quantidade de ativos.
      $('#stat-ativos').text(investimentos.length);
      // Renderiza o gráfico de categorias com os gastos carregados.
      renderizarCategorias(gastos);
      // Oculta qualquer mensagem de erro anterior.
      ocultarAlerta(feedback);
    } catch (erro) {
      // Exibe o erro retornado ao buscar os dados.
      mostrarAlerta(feedback, erro.message, 'danger');
    }
  };

  // Inicia o carregamento dos dados do dashboard.
  carregar();
}
