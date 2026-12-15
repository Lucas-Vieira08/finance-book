// Importa validação, formatação, sessão, serviço de gastos, feedback e máscaras.
import { padroes, criarValidadorFormulario } from '../core/validation.js';
import { converterParaNumero, obterDataAtualISO } from '../core/format.js';
import { vincularLogout, exigirSessao } from '../core/session.js';
import { criarGasto } from '../services/gastos.js';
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

  // Seleciona o formulário de cadastro de gasto.
  const formulario = document.querySelector('#gasto-form');
  // Seleciona a área de feedback do formulário.
  const feedback = document.querySelector('#gasto-feedback');
  // Seleciona o botão de envio do formulário.
  const botaoEnviar = formulario.querySelector('button[type="submit"]');
  // Seleciona o campo de data do gasto.
  const campoData = document.querySelector('#gasto-data');

  // Se o campo de data estiver vazio, preenche com a data atual.
  if (!campoData.value) {
    campoData.value = obterDataAtualISO();
  }

  // Configura a validação do formulário e a ação de envio.
  criarValidadorFormulario(
    formulario,
    // Regras de validação dos campos do gasto.
    {
      // Regras do campo descrição.
      descricao: {
        // Campo obrigatório.
        obrigatorio: true,
        // Deve respeitar o padrão de descrição.
        padrao: padroes.descricao,
        // Mensagem exibida quando o formato é inválido.
        mensagemPadrao: 'Use de 3 a 80 caracteres, sem símbolos especiais.'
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
      // Regras do campo categoria.
      categoria: {
        // Campo obrigatório.
        obrigatorio: true,
        // Mensagem específica quando nenhuma categoria é selecionada.
        mensagemObrigatorio: 'Selecione uma categoria.'
      },
      // Regras do campo data.
      data: {
        // Campo obrigatório.
        obrigatorio: true,
        // Mensagem específica quando a data não é informada.
        mensagemObrigatorio: 'Informe a data do gasto.'
      },
      // Regras do campo forma de pagamento.
      formaPagamento: {
        // Campo obrigatório.
        obrigatorio: true,
        // Mensagem específica quando nenhuma forma é selecionada.
        mensagemObrigatorio: 'Selecione a forma de pagamento.'
      }
    },
    // Callback executado quando os campos são válidos.
    async (dadosFormulario) => {
      // Oculta alertas anteriores.
      ocultarAlerta(feedback);
      // Coloca o botão em estado de carregamento.
      definirCarregamentoBotao(botaoEnviar, true, 'Salvando...');

      try {
        // Envia o novo gasto para a API (POST /gastos).
        await criarGasto({
          // Associa o gasto ao usuário logado.
          usuarioId: String(sessao.id),
          // Descrição sem espaços nas pontas.
          descricao: String(dadosFormulario.get('descricao')).trim(),
          // Valor convertido para número.
          valor: converterParaNumero(dadosFormulario.get('valor')),
          // Categoria selecionada.
          categoria: dadosFormulario.get('categoria'),
          // Data informada no campo de data.
          data: dadosFormulario.get('data'),
          // Forma de pagamento selecionada.
          formaPagamento: dadosFormulario.get('formaPagamento'),
          // Marca como recorrente quando o checkbox está marcado ("on").
          recorrente: dadosFormulario.get('recorrente') === 'on',
          // Data/hora de criação em formato ISO.
          criadoEm: new Date().toISOString()
        });
        // Exibe mensagem de sucesso antes de redirecionar.
        mostrarAlerta(feedback, 'Gasto salvo com sucesso. Redirecionando...', 'success');
        // Redireciona para a lista de gastos.
        location.assign('gastos.html');
      } catch (erro) {
        // Exibe a mensagem de erro retornada pela API.
        mostrarAlerta(feedback, erro.message, 'danger');
        // Restaura o botão ao estado normal.
        definirCarregamentoBotao(botaoEnviar, false);
      }
    }
  );
}
