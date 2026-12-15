// Importa validação, formatação, sessão, serviços, feedback e máscaras.
import { padroes, criarValidadorFormulario } from '../core/validation.js';
import { formatarMoeda, normalizarTicker, converterParaNumero, converterParaQuantidade, obterDataAtualISO } from '../core/format.js';
import { vincularLogout, exigirSessao } from '../core/session.js';
import { criarInvestimento } from '../services/investimentos.js';
import { buscarCotacao } from '../services/quotes.js';
import { ocultarAlerta, definirCarregamentoBotao, mostrarAlerta } from '../ui/feedback.js';
import { aplicarMascarasCampos } from '../ui/masks.js';

// Exige sessão ativa; se não houver, redireciona para o login.
const sessao = exigirSessao();

// Executa a lógica do formulário apenas se houver sessão.
if (sessao) {
  // Associa o logout aos links de saída da navegação.
  vincularLogout();
  // Aplica as máscaras de moeda e quantidade aos campos.
  aplicarMascarasCampos();

  // Seleciona o formulário de cadastro de investimento.
  const formulario = document.querySelector('#investimento-form');
  // Seleciona a área de feedback do formulário.
  const feedback = document.querySelector('#investimento-feedback');
  // Seleciona o botão de envio do formulário.
  const botaoEnviar = formulario.querySelector('button[type="submit"]');
  // Seleciona o campo do ativo (ticker ou nome).
  const campoAtivo = document.querySelector('#investimento-ativo');
  // Seleciona o select do tipo de investimento.
  const campoTipo = document.querySelector('#investimento-tipo');
  // Seleciona o campo de data do investimento.
  const campoData = document.querySelector('#investimento-data');

  // Define se o tipo informado utiliza ticker (ações e fundos, ou vazio).
  // Ações e fundos são negociados na B3 com ticker (PETR4, HGLG11); renda fixa e criptomoedas aceitam um nome livre.
  const usaTicker = (tipo) => tipo === '' || tipo === 'acoes' || tipo === 'fundos';

  // Ajusta as regras do campo ativo (padrão, tamanho e placeholder) conforme o tipo selecionado.
  const aplicarRegrasAtivo = () => {
    // Se o tipo usa ticker, aplica o padrão de ticker e força maiúsculas.
    if (usaTicker(campoTipo.value)) {
      // Define o padrão HTML de ticker (4 letras + 1 ou 2 números).
      campoAtivo.setAttribute('pattern', '[A-Z]{4}[0-9]{1,2}');
      // Limita o tamanho máximo do campo a 6 caracteres.
      campoAtivo.maxLength = 6;
      // Define o texto de exemplo do campo.
      campoAtivo.placeholder = 'Ex.: PETR4';
      // Normaliza o valor já digitado para maiúsculas.
      campoAtivo.value = normalizarTicker(campoAtivo.value);
      return;
    }

    // Para tipos sem ticker, remove o padrão de validação.
    campoAtivo.removeAttribute('pattern');
    // Permite nomes mais longos (até 40 caracteres).
    campoAtivo.maxLength = 40;
    // Define placeholder conforme criptomoeda ou renda fixa.
    campoAtivo.placeholder = campoTipo.value === 'criptomoedas' ? 'Ex.: Bitcoin' : 'Ex.: Tesouro Selic 2029';
  };

  // Ao digitar no campo ativo, mantém o texto em maiúsculas quando o tipo usa ticker.
  campoAtivo.addEventListener('input', () => {
    // Se o tipo não usa ticker, não altera o valor digitado.
    if (!usaTicker(campoTipo.value)) {
      return;
    }

    // Guarda a posição do cursor para não perdê-la ao transformar o texto.
    const posicaoCursor = campoAtivo.selectionStart;
    // Normaliza o valor para maiúsculas.
    campoAtivo.value = normalizarTicker(campoAtivo.value);
    // Restaura a posição do cursor.
    campoAtivo.setSelectionRange(posicaoCursor, posicaoCursor);
  });

  // Ao trocar o tipo de investimento, reaplica as regras e valida o campo ativo.
  campoTipo.addEventListener('change', () => {
    // Ajusta padrão, tamanho e placeholder do campo ativo.
    aplicarRegrasAtivo();

    // Se houver valor no campo ativo, dispara validação de blur.
    if (campoAtivo.value) {
      campoAtivo.dispatchEvent(new Event('blur'));
    }
  });

  // Aplica as regras iniciais do campo ativo ao carregar a página.
  aplicarRegrasAtivo();

  // Cotação atual (brapi.dev): o usuário informa a quantidade de cotas e, com a cotação, o valor investido é calculado.
  // Seleciona a caixa de cotação do formulário.
  const caixaCotacao = document.querySelector('#investimento-cotacao');
  // Seleciona o botão de consultar cotação.
  const botaoCotacao = document.querySelector('#investimento-cotacao-btn');
  // Seleciona o texto informativo da cotação.
  const infoCotacao = document.querySelector('#investimento-cotacao-info');
  // Seleciona o campo de quantidade de cotas.
  const campoQuantidade = document.querySelector('#investimento-quantidade');
  // Seleciona o campo de valor investido.
  const campoValor = document.querySelector('#investimento-valor');
  // Texto padrão exibido antes de consultar a cotação.
  const dicaCotacao = 'Consulte a cotação para calcular o valor investido a partir da quantidade de cotas.';
  // Guarda a cotação atual consultada (ou null quando não há).
  let cotacao = null;

  // Mostra ou esconde a caixa de cotação conforme o tipo e limpa a cotação armazenada.
  const sincronizarCaixaCotacao = () => {
    // Esconde a caixa quando o tipo não usa ticker (ou está vazio).
    caixaCotacao.hidden = !usaTicker(campoTipo.value) || campoTipo.value === '';
    // Descarta a cotação anterior.
    cotacao = null;
    // Restaura o texto informativo padrão.
    infoCotacao.textContent = dicaCotacao;
  };

  // Calcula e preenche o valor investido (quantidade × cotação) quando há dados válidos.
  const preencherValor = () => {
    // Converte a quantidade informada para número inteiro.
    const quantidade = converterParaQuantidade(campoQuantidade.value);

    // Só calcula se houver cotação, quantidade válida e maior que zero.
    if (cotacao && Number.isFinite(quantidade) && quantidade > 0) {
      // Multiplica quantidade pelo preço e formata no padrão brasileiro de duas casas decimais.
      campoValor.value = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(
        quantidade * cotacao.preco
      );
    }
  };

  // Ao trocar o tipo, sincroniza a visibilidade da caixa de cotação.
  campoTipo.addEventListener('change', sincronizarCaixaCotacao);
  // Ao editar o ativo, invalida a cotação consultada anteriormente.
  campoAtivo.addEventListener('input', () => {
    cotacao = null;
  });
  // Ao editar a quantidade, recalcula o valor investido.
  campoQuantidade.addEventListener('input', preencherValor);

  // Ao clicar em consultar cotação, busca o preço atual na brapi.dev e preenche o valor.
  botaoCotacao.addEventListener('click', async () => {
    // Coloca o botão em estado de carregamento.
    definirCarregamentoBotao(botaoCotacao, true, 'Consultando...');

    try {
      // Busca a cotação do ativo informado.
      cotacao = await buscarCotacao(campoAtivo.value);
      // Exibe o símbolo e o preço por cota na área de informação.
      infoCotacao.textContent = `Cotação de ${cotacao.simbolo}: ${formatarMoeda(cotacao.preco)} por cota.`;
      // Recalcula o valor investido com a nova cotação.
      preencherValor();
    } catch (erro) {
      // Descarta a cotação em caso de erro.
      cotacao = null;
      // Exibe o erro e orienta preencher o valor manualmente.
      infoCotacao.textContent = `${erro.message} Informe o valor investido manualmente.`;
    } finally {
      // Restaura o botão ao estado normal.
      definirCarregamentoBotao(botaoCotacao, false);
    }
  });

  // Se o campo de data estiver vazio, preenche com a data atual.
  if (!campoData.value) {
    campoData.value = obterDataAtualISO();
  }

  // Configura a validação do formulário e a ação de envio.
  criarValidadorFormulario(
    formulario,
    // Regras de validação dos campos do investimento.
    {
      // Regras do campo ativo.
      ativo: {
        // Campo obrigatório.
        obrigatorio: true,
        // Mensagem padrão quando a validação do campo falha.
        mensagemPadrao: 'Use um ticker como PETR4 ou HGLG11.',
        // Validação personalizada conforme o tipo do investimento.
        validar: (valor, formularioAtual) => {
          // Obtém o tipo atualmente selecionado no formulário.
          const tipo = formularioAtual.elements.tipo.value;

          // Para tipos com ticker, exige o padrão de ticker.
          if (usaTicker(tipo)) {
            return padroes.ticker.test(normalizarTicker(valor)) ? '' : 'Use um ticker como PETR4 ou HGLG11.';
          }

          // Para os demais tipos, exige um nome válido de 3 a 80 caracteres.
          return padroes.descricao.test(valor) ? '' : 'Informe o nome do ativo (3 a 80 caracteres, sem símbolos especiais).';
        }
      },
      // Regras do campo tipo.
      tipo: {
        // Campo obrigatório.
        obrigatorio: true,
        // Mensagem específica quando nenhum tipo é selecionado.
        mensagemObrigatorio: 'Selecione o tipo do investimento.'
      },
      // Regras do campo quantidade.
      quantidade: {
        // Campo obrigatório.
        obrigatorio: true,
        // Validação personalizada: quantidade inteira maior que zero.
        validar: (valor) => {
          // Converte o texto mascarado em quantidade inteira.
          const quantidade = converterParaQuantidade(valor);
          // Retorna vazio se válido ou a mensagem de erro caso contrário.
          return Number.isFinite(quantidade) && quantidade > 0 ? '' : 'Informe uma quantidade maior que zero.';
        }
      },
      // Regras do campo valor.
      valor: {
        // Campo obrigatório.
        obrigatorio: true,
        // Validação personalizada: valor numérico maior que zero.
        validar: (valor) => {
          // Converte o texto mascarado em número.
          const quantia = converterParaNumero(valor);
          // Retorna vazio se válido ou a mensagem de erro caso contrário.
          return Number.isFinite(quantia) && quantia > 0 ? '' : 'Informe um valor maior que zero.';
        }
      },
      // Regras do campo data.
      data: {
        // Campo obrigatório.
        obrigatorio: true,
        // Mensagem específica quando a data não é informada.
        mensagemObrigatorio: 'Informe a data do investimento.'
      }
    },
    // Callback executado quando os campos são válidos.
    async (dadosFormulario) => {
      // Oculta alertas anteriores.
      ocultarAlerta(feedback);
      // Coloca o botão em estado de carregamento.
      definirCarregamentoBotao(botaoEnviar, true, 'Salvando...');

      try {
        // Envia o novo investimento para a API (POST /investimentos).
        await criarInvestimento({
          // Associa o investimento ao usuário logado.
          usuarioId: String(sessao.id),
          // Normaliza como ticker quando o tipo exige; senão, usa o nome sem espaços nas pontas.
          ativo: usaTicker(dadosFormulario.get('tipo'))
            ? normalizarTicker(dadosFormulario.get('ativo'))
            : String(dadosFormulario.get('ativo')).trim(),
          // Tipo selecionado.
          tipo: dadosFormulario.get('tipo'),
          // Quantidade convertida para número inteiro.
          quantidade: converterParaQuantidade(dadosFormulario.get('quantidade')),
          // Valor investido convertido para número.
          valor: converterParaNumero(dadosFormulario.get('valor')),
          // Data informada no campo de data.
          data: dadosFormulario.get('data'),
          // Data/hora de criação em formato ISO.
          criadoEm: new Date().toISOString()
        });
        // Exibe mensagem de sucesso antes de redirecionar.
        mostrarAlerta(feedback, 'Investimento salvo com sucesso. Redirecionando...', 'success');
        // Redireciona para a lista de investimentos.
        location.assign('investimentos.html');
      } catch (erro) {
        // Exibe a mensagem de erro retornada pela API.
        mostrarAlerta(feedback, erro.message, 'danger');
        // Restaura o botão ao estado normal.
        definirCarregamentoBotao(botaoEnviar, false);
      }
    }
  );
}
