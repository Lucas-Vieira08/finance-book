// Classes CSS dos tipos de alerta, usadas para limpar o estado anterior antes de exibir um novo.
const classesAlerta = 'fb-alert--info fb-alert--danger fb-alert--success';

// Exibe uma mensagem de alerta em um elemento, com estilo conforme o tipo (info, danger, success).
export function mostrarAlerta(elemento, mensagem, tipo = 'info') {
  // Se o elemento não existir, não faz nada.
  if (!elemento) {
    return;
  }

  // Obtém o jQuery global carregado no HTML.
  const $ = window.jQuery;

  // Se o jQuery estiver disponível, usa animação de fadeIn para mostrar o alerta.
  if ($) {
    // Interrompe animações pendentes, remove ocultação/classes antigas, adiciona a classe do tipo e define o texto.
    $(elemento)
      .stop(true, true)
      .removeClass(`d-none ${classesAlerta}`)
      .addClass(`fb-alert--${tipo}`)
      .text(mensagem)
      .hide()
      // Exibe o alerta com animação de aparecimento.
      .fadeIn(200);
    return;
  }

  // Fallback sem jQuery: remove "d-none" e classes antigas.
  elemento.classList.remove('d-none', ...classesAlerta.split(' '));
  // Adiciona a classe correspondente ao tipo do alerta.
  elemento.classList.add(`fb-alert--${tipo}`);
  // Define o texto do alerta.
  elemento.textContent = mensagem;
}

// Oculta um alerta adicionando a classe utilitária "d-none".
export function ocultarAlerta(elemento) {
  // Se o elemento não existir, não faz nada.
  if (!elemento) {
    return;
  }

  // Obtém o jQuery global.
  const $ = window.jQuery;

  // Com jQuery, apenas adiciona a classe que esconde o elemento.
  if ($) {
    $(elemento).addClass('d-none');
    return;
  }

  // Fallback sem jQuery.
  elemento.classList.add('d-none');
}

// Alterna um botão entre estado de carregamento (desabilitado com texto) e estado normal.
export function definirCarregamentoBotao(botao, estaCarregando, textoCarregamento = 'Processando...') {
  // Se o botão não existir, não faz nada.
  if (!botao) {
    return;
  }

  // Ao entrar em carregamento, salva o texto original, desabilita e troca o texto.
  if (estaCarregando) {
    // Guarda o texto atual no dataset para restaurar depois.
    botao.dataset.originalText = botao.textContent;
    // Impede novos cliques enquanto processa.
    botao.disabled = true;
    // Exibe o texto de carregamento.
    botao.textContent = textoCarregamento;
    return;
  }

  // Ao sair do carregamento, reabilita o botão.
  botao.disabled = false;
  // Restaura o texto original salvo (ou mantém o atual se não houver original).
  botao.textContent = botao.dataset.originalText || botao.textContent;
}
