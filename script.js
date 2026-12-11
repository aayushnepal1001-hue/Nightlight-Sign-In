const scene = document.querySelector('.scene');
const lampControl = document.querySelector('#lamp-control');
const pullCord = document.querySelector('#pull-cord');
const loginForm = document.querySelector('#login-form');
const passwordInput = document.querySelector('#password');
const passwordToggle = document.querySelector('.password-toggle');
const formMessage = document.querySelector('.form-message');

function setLampState(isOn) {
  scene.dataset.lampOn = String(isOn);
  lampControl.setAttribute('aria-pressed', String(isOn));
  lampControl.setAttribute('aria-label', isOn ? 'Turn lamp off' : 'Turn lamp on');
  pullCord.setAttribute('aria-label', isOn ? 'Pull lamp cord to turn light off' : 'Pull lamp cord to turn light on');
}

function pullLamp() {
  pullCord.classList.remove('is-pulling');
  void pullCord.offsetWidth;
  pullCord.classList.add('is-pulling');
  setLampState(scene.dataset.lampOn !== 'true');
  window.setTimeout(() => pullCord.classList.remove('is-pulling'), 220);
}

lampControl.addEventListener('click', pullLamp);
pullCord.addEventListener('click', pullLamp);

passwordToggle.addEventListener('click', () => {
  const isVisible = passwordInput.type === 'text';
  passwordInput.type = isVisible ? 'password' : 'text';
  passwordToggle.textContent = isVisible ? 'show' : 'hide';
  passwordToggle.setAttribute('aria-label', isVisible ? 'Show password' : 'Hide password');
  passwordToggle.setAttribute('aria-pressed', String(!isVisible));
});

loginForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!loginForm.checkValidity()) {
    formMessage.textContent = 'A valid email and password are needed.';
    loginForm.reportValidity();
    return;
  }
  formMessage.textContent = 'Welcome back. Opening your room...';
});
