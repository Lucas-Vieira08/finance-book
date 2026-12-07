export const patterns = {
  email: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
  nome: /^[A-Za-zÀ-ÖØ-öø-ÿ' ]{3,80}$/,
  descricao: /^[A-Za-zÀ-ÖØ-öø-ÿ0-9 .,'-]{3,80}$/,
  ticker: /^[A-Z]{4}[0-9]{1,2}$/,
  senha: /^(?=.*[A-Za-z])(?=.*\d).{8,}$/
};

const messages = {
  required: 'Este campo é obrigatório.',
  type: 'Informe um valor válido.',
  pattern: 'O valor informado não segue o formato esperado.',
  minLength: 'O valor informado é muito curto.',
  range: 'O valor informado está abaixo do mínimo permitido.'
};

function fieldsByName(form, name) {
  return Array.from(form.querySelectorAll(`[name="${name}"]`));
}

function getContainer(field) {
  if (field.type === 'radio' || field.type === 'checkbox') {
    return field.closest('.fb-choice-group') || field.closest('.col-12') || field.parentElement;
  }

  return field.closest('.col-12') || field.parentElement;
}

function getErrorElement(container) {
  let error = container.querySelector('.fb-field-error');

  if (!error) {
    error = document.createElement('p');
    error.className = 'fb-field-error';
    container.append(error);
  }

  return error;
}

function setError(form, field, message) {
  const fields = field.type === 'radio' || field.type === 'checkbox' ? fieldsByName(form, field.name) : [field];
  const container = getContainer(field);

  container.classList.add('is-invalid');
  fields.forEach((item) => {
    item.classList.add('is-invalid');
    item.setAttribute('aria-invalid', 'true');
  });
  getErrorElement(container).textContent = message;
}

function clearError(form, field) {
  const fields = field.type === 'radio' || field.type === 'checkbox' ? fieldsByName(form, field.name) : [field];
  const container = getContainer(field);

  container.classList.remove('is-invalid');
  fields.forEach((item) => {
    item.classList.remove('is-invalid');
    item.removeAttribute('aria-invalid');
  });

  const error = container.querySelector('.fb-field-error');

  if (error) {
    error.textContent = '';
  }
}

function getValue(form, name) {
  const fields = fieldsByName(form, name);

  if (!fields.length) {
    return '';
  }

  const field = fields[0];

  if (field.type === 'radio') {
    const checked = fields.find((item) => item.checked);
    return checked ? checked.value : '';
  }

  if (field.type === 'checkbox') {
    return field.checked;
  }

  return field.value.trim();
}

function getNativeMessage(field, rule) {
  if (!field.validity) {
    return '';
  }

  if (field.validity.valueMissing) {
    return rule.requiredMessage || messages.required;
  }

  if (field.validity.typeMismatch) {
    return rule.patternMessage || messages.type;
  }

  if (field.validity.patternMismatch) {
    return rule.patternMessage || messages.pattern;
  }

  if (field.validity.tooShort) {
    return rule.minLengthMessage || messages.minLength;
  }

  if (field.validity.rangeUnderflow) {
    return rule.rangeMessage || messages.range;
  }

  return '';
}

export function validateField(form, name, rule) {
  const fields = fieldsByName(form, name);

  if (!fields.length) {
    return true;
  }

  const field = fields[0];
  const value = getValue(form, name);
  const nativeMessage = getNativeMessage(field, rule);

  if (nativeMessage) {
    setError(form, field, nativeMessage);
    return false;
  }

  if (rule.required && (value === '' || value === false)) {
    setError(form, field, rule.requiredMessage || messages.required);
    return false;
  }

  if (rule.pattern && value && !rule.pattern.test(String(value))) {
    setError(form, field, rule.patternMessage || messages.pattern);
    return false;
  }

  if (rule.minLength && String(value).length > 0 && String(value).length < rule.minLength) {
    setError(form, field, rule.minLengthMessage || messages.minLength);
    return false;
  }

  if (rule.matches) {
    const otherValue = getValue(form, rule.matches);

    if (value !== otherValue) {
      setError(form, field, rule.matchesMessage || 'Os valores não coincidem.');
      return false;
    }
  }

  if (rule.validate) {
    const customMessage = rule.validate(value, form);

    if (customMessage) {
      setError(form, field, customMessage);
      return false;
    }
  }

  clearError(form, field);
  return true;
}

export function createFormValidator(form, rules, onSubmit) {
  const names = Object.keys(rules);

  const validate = () => {
    let firstInvalid = null;

    names.forEach((name) => {
      if (!validateField(form, name, rules[name]) && !firstInvalid) {
        firstInvalid = name;
      }
    });

    if (firstInvalid) {
      const field = fieldsByName(form, firstInvalid)[0];
      field?.focus();
    }

    return !firstInvalid;
  };

  const reset = () => {
    names.forEach((name) => {
      fieldsByName(form, name).forEach((field) => clearError(form, field));
    });
  };

  names.forEach((name) => {
    fieldsByName(form, name).forEach((field) => {
      const eventName = field.tagName === 'SELECT' || field.type === 'radio' || field.type === 'checkbox' ? 'change' : 'input';

      field.addEventListener(eventName, () => {
        if (field.classList.contains('is-invalid') || field.closest('.is-invalid')) {
          validateField(form, name, rules[name]);
        }
      });

      field.addEventListener('blur', () => validateField(form, name, rules[name]));
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!validate()) {
      return;
    }

    onSubmit(new FormData(form), { form, validate, reset });
  });

  return { validate, reset };
}
