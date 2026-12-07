const alertClasses = 'fb-alert--info fb-alert--danger fb-alert--success';

export function showAlert(element, message, type = 'info') {
  if (!element) {
    return;
  }

  const $ = window.jQuery;

  if ($) {
    $(element).stop(true, true).removeClass(`d-none ${alertClasses}`).addClass(`fb-alert--${type}`).text(message).hide().fadeIn(200);
    return;
  }

  element.classList.remove('d-none', ...alertClasses.split(' '));
  element.classList.add(`fb-alert--${type}`);
  element.textContent = message;
}

export function hideAlert(element) {
  if (!element) {
    return;
  }

  const $ = window.jQuery;

  if ($) {
    $(element).addClass('d-none');
    return;
  }

  element.classList.add('d-none');
}

export function setButtonLoading(button, isLoading, loadingText = 'Processando...') {
  if (!button) {
    return;
  }

  if (isLoading) {
    button.dataset.originalText = button.textContent;
    button.disabled = true;
    button.textContent = loadingText;
    return;
  }

  button.disabled = false;
  button.textContent = button.dataset.originalText || button.textContent;
}
