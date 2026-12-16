const form = document.getElementById('login-form');
const username = document.getElementById('username');
const password = document.getElementById('password');
const statusMessage = document.getElementById('error-message');
const togglePassword = document.getElementById('toggle-password');
const capsHint = document.getElementById('caps-hint');

function showMessage(message, type = '') {
  statusMessage.textContent = message;
  statusMessage.className = `status-message ${type}`.trim();
}

function clearFieldError(event) {
  event.currentTarget.removeAttribute('aria-invalid');
  if (statusMessage.classList.contains('error')) showMessage('');
}

username.addEventListener('input', clearFieldError);
password.addEventListener('input', clearFieldError);

for (const eventName of ['keydown', 'keyup']) {
  password.addEventListener(eventName, (event) => {
    capsHint.hidden = !event.getModifierState('CapsLock');
  });
}
password.addEventListener('blur', () => { capsHint.hidden = true; });

togglePassword.addEventListener('click', () => {
  const reveal = password.type === 'password';
  password.type = reveal ? 'text' : 'password';
  togglePassword.textContent = reveal ? 'Ocultar' : 'Mostrar';
  togglePassword.setAttribute('aria-label', reveal ? 'Ocultar senha' : 'Mostrar senha');
  togglePassword.setAttribute('aria-pressed', String(reveal));
  password.focus();
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  showMessage('');
  username.removeAttribute('aria-invalid');
  password.removeAttribute('aria-invalid');

  const user = username.value.trim();
  const pass = password.value;
  if (!user || !pass) {
    if (!user) username.setAttribute('aria-invalid', 'true');
    if (!pass) password.setAttribute('aria-invalid', 'true');
    showMessage('Preencha o usuário e a senha para continuar.', 'error');
    (!user ? username : password).focus();
    return;
  }

  if (user === 'admin' && pass === '123') {
    showMessage('Acesso de demonstração liberado. Nenhum dado foi enviado.', 'success');
    return;
  }

  username.setAttribute('aria-invalid', 'true');
  password.setAttribute('aria-invalid', 'true');
  showMessage('Usuário ou senha incorretos. Use os dados de demonstração abaixo.', 'error');
  password.focus();
});
