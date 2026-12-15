// Expressões regulares usadas para validar os campos dos formulários.
export const padroes = {
  // Valida um endereço de e-mail básico.
  email: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
  // Valida um nome com letras (com acentos), espaços e apóstrofo, de 3 a 80 caracteres.
  nome: /^[A-Za-zÀ-ÖØ-öø-ÿ' ]{3,80}$/,
  // Valida uma descrição alfanumérica simples de 3 a 80 caracteres.
  descricao: /^[A-Za-zÀ-ÖØ-öø-ÿ0-9 .,'-]{3,80}$/,
  // Valida um ticker no formato de 4 letras maiúsculas seguidas de 1 ou 2 números.
  ticker: /^[A-Z]{4}[0-9]{1,2}$/,
  // Valida uma senha com pelo menos 8 caracteres, contendo letras e números.
  senha: /^(?=.*[A-Za-z])(?=.*\d).{8,}$/
};

// Mensagens padrão exibidas quando uma regra de validação falha.
const mensagens = {
  // Mensagem para campo obrigatório vazio.
  obrigatorio: 'Este campo é obrigatório.',
  // Mensagem para valor com tipo inválido.
  tipo: 'Informe um valor válido.',
  // Mensagem para valor fora do formato esperado.
  padrao: 'O valor informado não segue o formato esperado.',
  // Mensagem para valor curto demais.
  tamanhoMinimo: 'O valor informado é muito curto.',
  // Mensagem para valor abaixo do mínimo permitido.
  intervalo: 'O valor informado está abaixo do mínimo permitido.'
};

// Busca no formulário todos os campos que possuem determinado atributo "name".
function obterCamposPorNome(formulario, nome) {
  // Converte a NodeList resultante em array para permitir métodos como find/forEach.
  return Array.from(formulario.querySelectorAll(`[name="${nome}"]`));
}

// Encontra o elemento visual (container) onde o erro do campo deve ser exibido.
function obterContainer(campo) {
  // Para rádio/checkbox, procura o grupo de opções ou a coluna do campo.
  if (campo.type === 'radio' || campo.type === 'checkbox') {
    return campo.closest('.fb-choice-group') || campo.closest('.col-12') || campo.parentElement;
  }

  // Para os demais campos, usa a coluna do grid ou o elemento pai.
  return campo.closest('.col-12') || campo.parentElement;
}

// Obtém (ou cria) o parágrafo de mensagem de erro dentro de um container.
function obterElementoErro(container) {
  // Tenta localizar o elemento de erro já existente.
  let erro = container.querySelector('.fb-field-error');

  // Se não existir, cria um novo parágrafo com a classe de erro.
  if (!erro) {
    erro = document.createElement('p');
    erro.className = 'fb-field-error';
    // Insere o elemento de erro dentro do container.
    container.append(erro);
  }

  // Retorna o elemento de erro pronto para receber texto.
  return erro;
}

// Aplica estado de erro visual e mensagem a um campo (ou grupo de campos).
function definirErro(formulario, campo, mensagem) {
  // Para rádio/checkbox, considera todos os campos de mesmo nome; para os demais, apenas o campo.
  const campos = campo.type === 'radio' || campo.type === 'checkbox' ? obterCamposPorNome(formulario, campo.name) : [campo];
  // Obtém o container visual do campo.
  const container = obterContainer(campo);

  // Marca o container como inválido (classe usada pelo CSS).
  container.classList.add('is-invalid');
  // Percorre os campos envolvidos marcando-os como inválidos e acessíveis.
  campos.forEach((item) => {
    item.classList.add('is-invalid');
    item.setAttribute('aria-invalid', 'true');
  });
  // Escreve a mensagem no elemento de erro do container.
  obterElementoErro(container).textContent = mensagem;
}

// Remove o estado de erro e limpa a mensagem de um campo (ou grupo).
function limparErro(formulario, campo) {
  // Para rádio/checkbox usa todos os campos do grupo; senão, apenas o campo.
  const campos = campo.type === 'radio' || campo.type === 'checkbox' ? obterCamposPorNome(formulario, campo.name) : [campo];
  // Obtém o container do campo.
  const container = obterContainer(campo);

  // Remove a marcação de inválido do container.
  container.classList.remove('is-invalid');
  // Limpa a marcação e o atributo de acessibilidade de cada campo.
  campos.forEach((item) => {
    item.classList.remove('is-invalid');
    item.removeAttribute('aria-invalid');
  });

  // Localiza o elemento de mensagem de erro do container.
  const erro = container.querySelector('.fb-field-error');

  // Se existir, limpa o texto da mensagem.
  if (erro) {
    erro.textContent = '';
  }
}

// Obtém o valor atual de um campo pelo nome (tratando radio e checkbox).
function obterValor(formulario, nome) {
  // Busca todos os campos com o nome informado.
  const campos = obterCamposPorNome(formulario, nome);

  // Se nenhum campo existir, retorna texto vazio.
  if (!campos.length) {
    return '';
  }

  // Pega o primeiro campo do grupo.
  const campo = campos[0];

  // Para radio, retorna o valor da opção marcada ou vazio se nenhuma estiver marcada.
  if (campo.type === 'radio') {
    const marcado = campos.find((item) => item.checked);
    return marcado ? marcado.value : '';
  }

  // Para checkbox, retorna o estado booleano marcado/desmarcado.
  if (campo.type === 'checkbox') {
    return campo.checked;
  }

  // Para os demais campos, retorna o valor sem espaços nas pontas.
  return campo.value.trim();
}

// Obtém a mensagem de validação nativa do navegador para um campo, conforme a regra.
function obterMensagemNativa(campo, regra) {
  // Se o campo não expõe a API de validação, não há mensagem nativa.
  if (!campo.validity) {
    return '';
  }

  // Campo obrigatório não preenchido.
  if (campo.validity.valueMissing) {
    return regra.mensagemObrigatorio || mensagens.obrigatorio;
  }

  // Tipo de valor inválido (ex.: e-mail inválido).
  if (campo.validity.typeMismatch) {
    return regra.mensagemPadrao || mensagens.tipo;
  }

  // Valor não corresponde ao padrão (pattern) do HTML.
  if (campo.validity.patternMismatch) {
    return regra.mensagemPadrao || mensagens.padrao;
  }

  // Valor menor que o tamanho mínimo permitido.
  if (campo.validity.tooShort) {
    return regra.mensagemTamanhoMinimo || mensagens.tamanhoMinimo;
  }

  // Valor abaixo do mínimo numérico permitido.
  if (campo.validity.rangeUnderflow) {
    return regra.mensagemIntervalo || mensagens.intervalo;
  }

  // Sem erros nativos.
  return '';
}

// Valida um único campo com base na regra recebida e atualiza a interface.
export function validarCampo(formulario, nome, regra) {
  // Busca os campos com o nome informado.
  const campos = obterCamposPorNome(formulario, nome);

  // Se o campo não existe no formulário, considera válido.
  if (!campos.length) {
    return true;
  }

  // Usa o primeiro campo como referência do grupo.
  const campo = campos[0];
  // Obtém o valor atual do campo.
  const valor = obterValor(formulario, nome);
  // Obtém a mensagem nativa de validação, se houver.
  const mensagemNativa = obterMensagemNativa(campo, regra);

  // Se houver mensagem nativa, exibe o erro e considera inválido.
  if (mensagemNativa) {
    definirErro(formulario, campo, mensagemNativa);
    return false;
  }

  // Verifica regra de obrigatoriedade (vazio ou falso).
  if (regra.obrigatorio && (valor === '' || valor === false)) {
    definirErro(formulario, campo, regra.mensagemObrigatorio || mensagens.obrigatorio);
    return false;
  }

  // Verifica se o valor (quando presente) corresponde ao padrão regex da regra.
  if (regra.padrao && valor && !regra.padrao.test(String(valor))) {
    definirErro(formulario, campo, regra.mensagemPadrao || mensagens.padrao);
    return false;
  }

  // Verifica o tamanho mínimo do valor, quando houver conteúdo.
  if (regra.tamanhoMinimo && String(valor).length > 0 && String(valor).length < regra.tamanhoMinimo) {
    definirErro(formulario, campo, regra.mensagemTamanhoMinimo || mensagens.tamanhoMinimo);
    return false;
  }

  // Verifica se o valor é igual ao de outro campo (ex.: confirmar senha).
  if (regra.correspondeA) {
    // Obtém o valor do campo de referência.
    const outroValor = obterValor(formulario, regra.correspondeA);

    // Se forem diferentes, exibe erro de correspondência.
    if (valor !== outroValor) {
      definirErro(formulario, campo, regra.mensagemCorrespondencia || 'Os valores não coincidem.');
      return false;
    }
  }

  // Executa validação personalizada fornecida pela regra.
  if (regra.validar) {
    // A função deve retornar texto de erro vazio quando o valor for válido.
    const mensagemPersonalizada = regra.validar(valor, formulario);

    // Se retornou mensagem, exibe o erro e considera inválido.
    if (mensagemPersonalizada) {
      definirErro(formulario, campo, mensagemPersonalizada);
      return false;
    }
  }

  // Nenhuma regra falhou: limpa o erro e considera o campo válido.
  limparErro(formulario, campo);
  return true;
}

// Cria e configura toda a validação de um formulário, com eventos e callback de envio.
export function criarValidadorFormulario(formulario, regras, aoEnviar) {
  // Lista os nomes dos campos que possuem regras definidas.
  const nomes = Object.keys(regras);

  // Valida todos os campos e foca o primeiro inválido, se houver.
  const validar = () => {
    // Armazena o nome do primeiro campo que falhar na validação.
    let primeiroInvalido = null;

    // Percorre todos os campos com regras.
    nomes.forEach((nome) => {
      // Valida o campo; se falhar e ainda não houver um primeiro inválido, registra-o.
      if (!validarCampo(formulario, nome, regras[nome]) && !primeiroInvalido) {
        primeiroInvalido = nome;
      }
    });

    // Se algum campo falhou, foca o primeiro inválido para acessibilidade.
    if (primeiroInvalido) {
      const campo = obterCamposPorNome(formulario, primeiroInvalido)[0];
      campo?.focus();
    }

    // Retorna true somente quando nenhum campo está inválido.
    return !primeiroInvalido;
  };

  // Limpa os erros de todos os campos validados.
  const reiniciar = () => {
    // Para cada campo com regra, limpa o estado e a mensagem de erro.
    nomes.forEach((nome) => {
      obterCamposPorNome(formulario, nome).forEach((campo) => limparErro(formulario, campo));
    });
  };

  // Configura os eventos de digitação, seleção e perda de foco de cada campo.
  nomes.forEach((nome) => {
    // Percorre todos os elementos do campo (incluindo grupos de radio/checkbox).
    obterCamposPorNome(formulario, nome).forEach((campo) => {
      // Escolhe o evento adequado: "change" para select/radio/checkbox e "input" para os demais.
      const nomeEvento = campo.tagName === 'SELECT' || campo.type === 'radio' || campo.type === 'checkbox' ? 'change' : 'input';

      // Revalida durante a digitação/seleção apenas se o campo já estiver marcado como inválido.
      campo.addEventListener(nomeEvento, () => {
        if (campo.classList.contains('is-invalid') || campo.closest('.is-invalid')) {
          validarCampo(formulario, nome, regras[nome]);
        }
      });

      // Valida o campo sempre que ele perde o foco.
      campo.addEventListener('blur', () => validarCampo(formulario, nome, regras[nome]));
    });
  });

  // Intercepta o envio do formulário para validar antes de executar o callback.
  formulario.addEventListener('submit', (evento) => {
    // Impede o envio padrão do navegador (recarregar a página).
    evento.preventDefault();

    // Se houver campos inválidos, interrompe o envio.
    if (!validar()) {
      return;
    }

    // Chama o callback com os dados do formulário e utilitários do validador.
    aoEnviar(new FormData(formulario), { formulario, validar, reiniciar });
  });

  // Retorna as funções de validar e limpar para uso externo, se necessário.
  return { validar, reiniciar };
}
