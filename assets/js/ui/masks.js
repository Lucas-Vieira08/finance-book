export function applyInputMasks() {
  const $ = window.jQuery;

  if (!$ || !$.fn.mask) {
    return;
  }

  $('[data-mask="currency"]').mask('#.##0,00', {
    reverse: true
  });

  $('[data-mask="quantity"]').mask('#.##0', {
    reverse: true
  });
}
