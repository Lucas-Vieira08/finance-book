// Importa validação, formatação, sessão, armazenamento, serviços, feedback, busca e tabela.
import { padroes, criarValidadorFormulario } from '../core/validation.js';
import { formatarMoeda, formatarPorcentagem, normalizarTicker } from '../core/format.js';
import { vincularLogout, exigirSessao } from '../core/session.js';
import { carregarUltimoTicker, salvarUltimoTicker } from '../core/storage.js';
import { listarInvestimentos } from '../services/investimentos.js';
import { buscarCotacao } from '../services/quotes.js';
import { ocultarAlerta, definirCarregamentoBotao, mostrarAlerta } from '../ui/feedback.js';
import { criarBuscaTabela } from '../ui/table-search.js';
import { renderizarLinhasInvestimentos, renderizarErroTabela } from '../ui/tables.js';

// Exige sessão ativa; se não houver, redireciona para o login.
const sessao = exigirSessao();

// Executa a lógica da página apenas se houver sessão.
if (sessao) {
  // Obtém o jQuery global.
  const $ = window.jQuery;
  // Seleciona o corpo da tabela de investimentos.
  const corpoTabela = document.querySelector('#investimentos-tbody');
  // Seleciona a área de feedback da lista de investimentos.
  const feedbackLista = document.querySelector('#investimentos-feedback');
  // Seleciona o texto de aviso/contagem de investimentos.
  const aviso = document.querySelector('#investimentos-note');
  // Configura a busca em tempo real da tabela de investimentos.
  const buscaTabela = criarBuscaTabela({
    // Campo de texto da busca.
    campoBusca: document.querySelector('#investimentos-search'),
    // Botão que limpa a busca.
    botaoLimpar: document.querySelector('#investimentos-search-clear'),
    // Corpo da tabela onde as linhas serão filtradas.
    corpoTabela,
    // Número de colunas da tabela (usado na linha de resultado vazio).
    colunas: 5
  });
  // Seleciona o formulário de consulta de cotação.
  const formularioCotacao = document.querySelector('#cotacao-form');
  // Seleciona a área de feedback da consulta de cotação.
  const feedbackCotacao = document.querySelector('#cotacao-feedback');
  // Seleciona o botão de consultar cotação.
  const botaoCotacao = document.querySelector('#cotacao-button');
  // Seleciona o campo de ticker da consulta.
  const campoTicker = document.querySelector('#cotacao-ativo');

  // Associa o logout aos links de saída da navegação.
  vincularLogout();
  // Preenche o campo de ticker com o último ticker consultado (ou PETR4).
  campoTicker.value = carregarUltimoTicker();

  // Limpa os campos de exibição da cotação, voltando ao estado inicial.
  const limparCotacao = () => {
    // Exibe traço no código do ativo.
    $('#cotacao-ativo-valor').text('—');
    // Limpa o nome do ativo.
    $('#cotacao-ativo-nome').text('');
    // Exibe traço no preço.
    $('#cotacao-preco').text('—');
    // Exibe traço na variação e remove as classes de cor.
    $('#cotacao-variacao').text('—').removeClass('text-success text-danger');
  };

  // Exibe na tela os dados de uma cotação consultada.
  const renderizarCotacao = (cotacao) => {
    // Converte a variação percentual para número.
    const variacao = Number(cotacao.variacaoPercentual);
    // Define a classe de cor (verde para positiva, vermelha para negativa).
    const classeVariacao = Number.isFinite(variacao) ? (variacao >= 0 ? 'text-success' : 'text-danger') : '';

    // Exibe o código do ativo.
    $('#cotacao-ativo-valor').text(cotacao.simbolo);
    // Exibe o nome do ativo.
    $('#cotacao-ativo-nome').text(cotacao.nome);
    // Exibe o preço formatado como moeda.
    $('#cotacao-preco').text(formatarMoeda(cotacao.preco));

    // Exibe a variação formatada e limpa classes de cor anteriores.
    const $variacao = $('#cotacao-variacao').text(formatarPorcentagem(cotacao.variacaoPercentual)).removeClass('text-success text-danger');

    // Aplica a classe de cor quando a variação é numérica.
    if (classeVariacao) {
      $variacao.addClass(classeVariacao);
    }
  };

  // Carrega os investimentos do usuário e atualiza a tabela.
  const carregar = async () => {
    // Exibe mensagem de carregamento.
    mostrarAlerta(feedbackLista, 'Carregando investimentos...', 'info');

    try {
      // Busca os investimentos do usuário logado.
      const investimentos = await listarInvestimentos(sessao.id);
      // Renderiza as linhas da tabela com os investimentos retornados.
      renderizarLinhasInvestimentos($(corpoTabela), investimentos);
      // Atualiza a contagem de investimentos (singular/plural).
      aviso.textContent = `${investimentos.length} ${
        investimentos.length === 1 ? 'investimento cadastrado' : 'investimentos cadastrados'
      }.`;
      // Reaplica a busca textual sobre as novas linhas.
      buscaTabela?.aplicar();
      // Oculta a mensagem de carregamento/erro.
      ocultarAlerta(feedbackLista);
    } catch (erro) {
      // Exibe estado de erro na tabela.
      renderizarErroTabela($(corpoTabela), 5, 'Não foi possível carregar os investimentos', 'Verifique a API local e tente novamente.');
      // Atualiza o texto de aviso.
      aviso.textContent = 'Não foi possível carregar os investimentos.';
      // Exibe a mensagem de erro retornada pela API.
      mostrarAlerta(feedbackLista, erro.message, 'danger');
    }
  };

  // Configura a validação e o envio do formulário de consulta de cotação.
  criarValidadorFormulario(
    formularioCotacao,
    // Regras de validação do campo de ticker.
    {
      ativo: {
        // Campo obrigatório.
        obrigatorio: true,
        // Deve respeitar o padrão de ticker.
        padrao: padroes.ticker,
        // Mensagem exibida quando o ticker é inválido.
        mensagemPadrao: 'Use um ticker como PETR4 ou VALE3.'
      }
    },
    // Callback executado quando o ticker informado é válido.
    async (dadosFormulario) => {
      // Normaliza o ticker digitado.
      const ticker = normalizarTicker(dadosFormulario.get('ativo'));
      // Salva o ticker como último consultado no localStorage.
      salvarUltimoTicker(ticker);
      // Coloca o botão em estado de carregamento.
      definirCarregamentoBotao(botaoCotacao, true, 'Consultando...');
      // Exibe mensagem de consulta em andamento.
      mostrarAlerta(feedbackCotacao, 'Consultando brapi.dev...', 'info');

      try {
        // Busca a cotação do ticker na brapi.dev.
        const cotacao = await buscarCotacao(ticker);
        // Exibe os dados da cotação na tela.
        renderizarCotacao(cotacao);
        // Exibe mensagem de sucesso com o símbolo consultado.
        mostrarAlerta(feedbackCotacao, `Cotação de ${cotacao.simbolo} atualizada.`, 'success');
      } catch (erro) {
        // Limpa os campos de cotação em caso de erro.
        limparCotacao();
        // Exibe a mensagem de erro retornada.
        mostrarAlerta(feedbackCotacao, erro.message, 'danger');
      } finally {
        // Restaura o botão ao estado normal.
        definirCarregamentoBotao(botaoCotacao, false);
      }
    }
  );

  // Carrega a lista de investimentos ao abrir a página.
  carregar();
}
