const form = document.getElementById('formulario');
const fields = Array.from(form.querySelectorAll('input'));
const result = document.getElementById('result');
const password = document.getElementById('pass');
const confirmation = document.getElementById('passConfirma');

function errorFor(field) {
  const value = field.value;
  if (!value.trim()) return 'Completa este campo.';
  switch (field.id) {
    case 'usuario':
      if (!/^[\p{L} ]{1,40}$/u.test(value.trim().normalize('NFC')))
        return 'Usa solo letras y espacios, hasta 40 caracteres.';
      break;
    case 'email':
      if (!/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)*\.[a-z]{2,}$/i.test(value.trim()) || field.validity.typeMismatch)
        return 'Revisa el correo. Ejemplo: ana@example.com';
      break;
    case 'pass':
      if (Array.from(value).length > 8) return 'La clave admite hasta 8 caracteres.';
      break;
    case 'passConfirma':
      if (value !== password.value) return 'Las claves no coinciden.';
  }
  return '';
}

function validate(field) {
  const error = errorFor(field);
  field.setAttribute('aria-invalid', String(Boolean(error)));
  field.nextElementSibling.textContent = error;
  return !error;
}

for (const field of fields) {
  field.addEventListener('input', () => {
    result.textContent = '';
    validate(field);
    if (field === password && confirmation.hasAttribute('aria-invalid')) validate(confirmation);
  });
}

form.addEventListener('submit', event => {
  event.preventDefault();
  const invalid = fields.filter(field => !validate(field));
  result.textContent = invalid.length ? '' : 'Validación correcta. Los cuatro campos cumplen las reglas del ejercicio.';
  if (invalid.length) invalid[0].focus();
});

form.addEventListener('reset', () => {
  for (const field of fields) {
    field.removeAttribute('aria-invalid');
    field.nextElementSibling.textContent = '';
  }
  result.textContent = '';
});

document.getElementById('sample').addEventListener('click', () => {
  const values = ['Ana Martín', 'ana@example.com', 'Demo2026', 'Demo2026'];
  fields.forEach((field, i) => {
    field.value = values[i];
    validate(field);
  });
  result.textContent = '';
});
