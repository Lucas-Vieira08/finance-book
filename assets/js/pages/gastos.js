// Importa sessão, armazenamento de filtros, serviço de gastos, feedback, busca e renderização da tabela.
import { vincularLogout, exigirSessao } from '../core/session.js';
import { limparFiltrosGasto, carregarFiltrosGasto, salvarFiltrosGasto } from '../core/storage.js';
import { listarGastos } from '../services/gastos.js';
import { ocultarAlerta, mostrarAlerta } from '../ui/feedback.js';
import { criarBuscaTabela } from '../ui/table-search.js';
import { renderizarLinhasGastos, renderizarErroTabela } from '../ui/tables.js';

// Exige sessão ativa; se não houver, redireciona para o login.
const sessao = exigirSessao();

// Executa a lógica da página apenas se houver sessão.
if (sessao) {
  // Obtém o jQuery global.
  const $ = window.jQuery;
  // Seleciona o formulário de filtros.
  const formulario = document.querySelector('#filtros-form');
  // Seleciona a área de feedback da página.
  const feedback = document.querySelector('#gastos-feedback');
  // Seleciona o texto de aviso/contagem de gastos.
  const aviso = document.querySelector('#gastos-note');
  // Seleciona o corpo da tabela de gastos.
  const corpoTabela = document.querySelector('#gastos-tbody');
  // Seleciona o botão de limpar filtros.
  const botaoLimpar = document.querySelector('#btn-limpar');
  // Configura a busca em tempo real da tabela de gastos.
  const buscaTabela = criarBuscaTabela({
    // Campo de texto da busca.
    campoBusca: document.querySelector('#gastos-search'),
    // Botão que limpa a busca.
    botaoLimpar: document.querySelector('#gastos-search-clear'),
    // Corpo da tabela onde as linhas serão filtradas.
    corpoTabela,
    // Número de colunas da tabela (usado na linha de resultado vazio).
    colunas: 5
  });
  // Recupera os filtros salvos anteriormente no localStorage.
  const filtrosArmazenados = carregarFiltrosGasto();

  // Associa o logout aos links de saída da navegação.
  vincularLogout();
  // Preenche o select de categoria com o filtro salvo (ou vazio).
  formulario.elements.categoria.value = filtrosArmazenados.categoria || '';
  // Preenche o campo "de" com a data inicial salva (ou vazio).
  formulario.elements.de.value = filtrosArmazenados.dataInicial || '';
  // Preenche o campo "até" com a data final salva (ou vazio).
  formulario.elements.ate.value = filtrosArmazenados.dataFinal || '';

  // Lê os valores atuais dos campos de filtro do formulário.
  const lerFiltros = () => ({
    // Valor selecionado de categoria.
    categoria: formulario.elements.categoria.value,
    // Valor do campo de data inicial ("de").
    dataInicial: formulario.elements.de.value,
    // Valor do campo de data final ("até").
    dataFinal: formulario.elements.ate.value
  });

  // Verifica se o período é inválido (data inicial posterior à data final).
  const intervaloInvalido = (filtros) => Boolean(filtros.dataInicial && filtros.dataFinal && filtros.dataInicial > filtros.dataFinal);

  // Mostra mensagens de período inválido na tabela, no aviso e no feedback.
  const mostrarIntervaloInvalido = () => {
    // Substitui a tabela por uma linha de erro explicando o período inválido.
    renderizarErroTabela($(corpoTabela), 5, 'Período inválido', 'A data inicial não pode ser posterior à data final.');
    // Atualiza o texto de aviso abaixo da tabela.
    aviso.textContent = 'Ajuste o período para carregar os gastos.';
    // Exibe alerta de erro na área de feedback.
    mostrarAlerta(feedback, 'A data inicial não pode ser posterior à data final.', 'danger');
  };

  // Busca os gastos na API conforme os filtros e atualiza a tabela.
  const carregar = async () => {
    // Lê os filtros atuais do formulário.
    const filtros = lerFiltros();

    // Se o período for inválido, exibe o erro e não consulta a API.
    if (intervaloInvalido(filtros)) {
      mostrarIntervaloInvalido();
      return;
    }

    // Exibe mensagem de carregamento.
    mostrarAlerta(feedback, 'Carregando gastos...', 'info');

    try {
      // Busca os gastos do usuário logado com os filtros aplicados.
      const gastos = await listarGastos(sessao.id, filtros);
      // Renderiza as linhas da tabela com os gastos retornados.
      renderizarLinhasGastos($(corpoTabela), gastos);
      // Atualiza a contagem de gastos encontrados (singular/plural).
      aviso.textContent = `${gastos.length} ${gastos.length === 1 ? 'gasto encontrado' : 'gastos encontrados'}.`;
      // Reaplica a busca textual sobre as novas linhas.
      buscaTabela?.aplicar();
      // Oculta a mensagem de carregamento/erro.
      ocultarAlerta(feedback);
    } catch (erro) {
      // Exibe estado de erro na tabela.
      renderizarErroTabela($(corpoTabela), 5, 'Não foi possível carregar os gastos', 'Verifique a API local e tente novamente.');
      // Atualiza o texto de aviso.
      aviso.textContent = 'Não foi possível carregar os gastos.';
      // Exibe a mensagem de erro retornada pela API.
      mostrarAlerta(feedback, erro.message, 'danger');
    }
  };

  // Ao submeter os filtros, valida o período, salva os filtros e recarrega a lista.
  formulario.addEventListener('submit', (evento) => {
    // Evita o recarregamento da página.
    evento.preventDefault();
    // Lê os filtros atuais.
    const filtros = lerFiltros();

    // Se o período for inválido, exibe o erro e interrompe.
    if (intervaloInvalido(filtros)) {
      mostrarIntervaloInvalido();
      return;
    }

    // Persiste os filtros no localStorage.
    salvarFiltrosGasto(filtros);
    // Recarrega os gastos com os novos filtros.
    carregar();
  });

  // Ao clicar em limpar, reseta o formulário, apaga os filtros salvos e recarrega a lista.
  botaoLimpar.addEventListener('click', (evento) => {
    // Evita que o link navegue antes do tratamento.
    evento.preventDefault();
    // Limpa todos os campos do formulário de filtros.
    formulario.reset();
    // Remove os filtros salvos do localStorage.
    limparFiltrosGasto();
    // Recarrega a lista sem filtros.
    carregar();
  });

  // Carrega a lista de gastos ao abrir a página.
  carregar();
}
