const modal = document.querySelector('#aspiration-modal');
const modalCategory = document.querySelector('#modal-category');
const modalClose = document.querySelector('#aspiration-modal .modal-close');
const menuButton = document.querySelector('.mobile-menu');
const nav = document.querySelector('.main-nav');
const toast = document.querySelector('#toast');
const authModal = document.querySelector('#auth-modal');
const authClose = document.querySelector('.auth-close');
const authGuest = document.querySelector('#auth-guest');
const authUser = document.querySelector('#auth-user');
const userChip = document.querySelector('#user-chip');
const logoutButton = document.querySelector('#logout-button');
const loginForm = document.querySelector('#login-form');
const registerForm = document.querySelector('#register-form');
const authAlert = document.querySelector('#auth-alert');
const authTitle = document.querySelector('#auth-title');
const authSubtitle = document.querySelector('#auth-subtitle');
const authStorageKey = 'suaraFebUser';
const sessionStorageKey = 'suaraFebSession';
let toastTimer;

function showToast(title, message) {
  document.querySelector('#toast-title').textContent = title;
  document.querySelector('#toast-message').textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 4200);
}

function openModal(category) {
  if (category) modalCategory.value = category;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  setTimeout(() => modalCategory.focus(), 80);
}

function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function parseStorage(key) {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch {
    return null;
  }
}

function showAuthAlert(message) {
  authAlert.textContent = message;
  authAlert.classList.add('show');
}

function clearAuthAlert() {
  authAlert.textContent = '';
  authAlert.classList.remove('show');
}

function setAuthMode(mode = 'login') {
  const isRegister = mode === 'register';
  loginForm.hidden = isRegister;
  registerForm.hidden = !isRegister;
  authTitle.textContent = isRegister ? 'Buat akun Suara FEB.' : 'Selamat datang kembali.';
  authSubtitle.textContent = isRegister ? 'Daftar untuk mengirim aspirasi dan memantau tindak lanjutnya.' : 'Masuk untuk mengelola aspirasi dan memantau tindak lanjutmu.';
  document.querySelectorAll('[data-auth-tab]').forEach((tab) => tab.classList.toggle('active', tab.dataset.authTab === mode));
  clearAuthAlert();
}

function openAuth(mode = 'login') {
  setAuthMode(mode);
  authModal.classList.add('open');
  authModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  setTimeout(() => (isRegisterMode() ? document.querySelector('#register-name') : document.querySelector('#login-email')).focus(), 80);
}

function isRegisterMode() {
  return !registerForm.hidden;
}

function closeAuth() {
  authModal.classList.remove('open');
  authModal.setAttribute('aria-hidden', 'true');
  authUser.classList.remove('open');
  document.body.style.overflow = '';
}

function updateAuthUI() {
  const session = parseStorage(sessionStorageKey);
  authGuest.hidden = Boolean(session);
  authUser.hidden = !session;
  if (!session) return;
  const displayName = session.name || session.email.split('@')[0];
  document.querySelector('#user-name').textContent = displayName.split(' ')[0];
  document.querySelector('#user-avatar').textContent = displayName.charAt(0).toUpperCase();
  document.querySelector('#user-email').textContent = session.email;
}

function startSession(user) {
  localStorage.setItem(sessionStorageKey, JSON.stringify({ name: user.name, email: user.email, role: user.role }));
  updateAuthUI();
}

document.querySelectorAll('.js-open-auth').forEach((button) => button.addEventListener('click', () => openAuth(button.dataset.authMode)));
document.querySelectorAll('[data-auth-tab]').forEach((tab) => tab.addEventListener('click', () => setAuthMode(tab.dataset.authTab)));
document.querySelectorAll('.js-switch-auth').forEach((button) => button.addEventListener('click', () => setAuthMode(button.dataset.authMode)));
authClose.addEventListener('click', closeAuth);
authModal.addEventListener('click', (event) => { if (event.target === authModal) closeAuth(); });
userChip.addEventListener('click', () => authUser.classList.toggle('open'));
logoutButton.addEventListener('click', () => {
  localStorage.removeItem(sessionStorageKey);
  updateAuthUI();
  showToast('Berhasil keluar', 'Sesi akunmu sudah diakhiri.');
});
document.addEventListener('click', (event) => {
  if (!authUser.contains(event.target)) authUser.classList.remove('open');
});
document.querySelectorAll('.toggle-password').forEach((button) => button.addEventListener('click', () => {
  const input = document.querySelector(`#${button.dataset.target}`);
  input.type = input.type === 'password' ? 'text' : 'password';
  button.textContent = input.type === 'password' ? 'Lihat' : 'Sembunyikan';
}));

loginForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const savedUser = parseStorage(authStorageKey);
  const email = document.querySelector('#login-email').value.trim().toLowerCase();
  const password = document.querySelector('#login-password').value;
  if (!savedUser || savedUser.email !== email || savedUser.password !== password) {
    showAuthAlert('Email atau password belum sesuai. Untuk demo, daftar akun terlebih dahulu.');
    return;
  }
  startSession(savedUser);
  closeAuth();
  event.target.reset();
  showToast('Selamat datang', `Kamu masuk sebagai ${savedUser.name}.`);
});

registerForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = document.querySelector('#register-name').value.trim();
  const email = document.querySelector('#register-email').value.trim().toLowerCase();
  const password = document.querySelector('#register-password').value;
  const confirmPassword = document.querySelector('#register-confirm').value;
  const role = document.querySelector('#register-role').value;
  if (password !== confirmPassword) {
    showAuthAlert('Konfirmasi password belum sama.');
    return;
  }
  if (password.length < 6) {
    showAuthAlert('Password minimal terdiri dari 6 karakter.');
    return;
  }
  const user = { name, email, password, role };
  localStorage.setItem(authStorageKey, JSON.stringify(user));
  startSession(user);
  closeAuth();
  event.target.reset();
  showToast('Akun berhasil dibuat', 'Kamu sudah masuk ke Suara FEB.');
});

document.querySelector('#forgot-password').addEventListener('click', () => showAuthAlert('Fitur reset password akan tersedia setelah backend terhubung.'));
updateAuthUI();

document.querySelectorAll('.js-open-modal').forEach((button) => {
  button.addEventListener('click', () => openModal(button.dataset.category));
});
modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (event) => { if (event.target === modal) closeModal(); });
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  if (modal.classList.contains('open')) closeModal();
  if (authModal.classList.contains('open')) closeAuth();
});

document.querySelector('#aspiration-form').addEventListener('submit', (event) => {
  event.preventDefault();
  closeModal();
  event.target.reset();
  showToast('Aspirasi tersimpan', 'Kode pelacakan demo: SFR-2024-024');
});

document.querySelector('#track-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const input = document.querySelector('#tracking-code');
  if (!input.value.trim()) {
    input.focus();
    showToast('Kode belum diisi', 'Masukkan kode aspirasi untuk melacak status.');
    return;
  }
  showToast('Status ditemukan', `Aspirasi ${input.value.trim().toUpperCase()} sedang ditinjau.`);
});

menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
});
nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => nav.classList.remove('open')));

const sections = [...document.querySelectorAll('main section[id]')];
const navLinks = [...document.querySelectorAll('.main-nav > a')];
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
    }
  });
}, { rootMargin: '-35% 0px -55% 0px' });
sections.forEach((section) => observer.observe(section));
