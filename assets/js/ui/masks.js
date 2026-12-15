// Aplica as máscaras de moeda e quantidade nos campos marcados com data-mask.
export function aplicarMascarasCampos() {
  // Obtém o jQuery global carregado no HTML.
  const $ = window.jQuery;

  // Se o jQuery ou o plugin de máscara não estiverem disponíveis, interrompe.
  if (!$ || !$.fn.mask) {
    return;
  }

  // Aplica a máscara de moeda (milhar com ponto, decimal com vírgula) nos campos de valor.
  $('[data-mask="currency"]').mask('#.##0,00', {
    // Digitação reversa: os números entram da direita para a esquerda.
    reverse: true
  });

  // Aplica a máscara de quantidade inteira (separador de milhar) nos campos de quantidade.
  $('[data-mask="quantity"]').mask('#.##0', {
    // Digitação reversa: os números entram da direita para a esquerda.
    reverse: true
  });
}
