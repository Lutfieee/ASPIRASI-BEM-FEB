const siteFavicon = document.querySelector('link[rel~="icon"]') || document.createElement('link');
siteFavicon.rel = 'icon';
siteFavicon.type = 'image/png';
siteFavicon.href = 'public/assets/bem-feb-logo.png';
document.head.appendChild(siteFavicon);

const aspirationModal = document.querySelector('#aspiration-modal');
const authModal = document.querySelector('#auth-modal');
const achievementModal = document.querySelector('#achievement-modal');
const achievementDetailModal = document.querySelector('#achievement-detail-modal');
const toast = document.querySelector('#toast');
const modalCategory = document.querySelector('#modal-category');
const authGuest = document.querySelector('#auth-guest');
const authUser = document.querySelector('#auth-user');
const loginForm = document.querySelector('#login-form');
const registerForm = document.querySelector('#register-form');
const authAlert = document.querySelector('#auth-alert');
const authStorageKey = 'sigapFebUser';
const sessionStorageKey = 'sigapFebSession';
const achievementsStorageKey = 'sigapFebAchievements';
let toastTimer;
let achievementImageData = '';

function showToast(title, message) {
  document.querySelector('#toast-title').textContent = title;
  document.querySelector('#toast-message').textContent = message;
  toast.classList.add('show');
  toast.style.top = `${window.scrollY + window.innerHeight - toast.offsetHeight - 18}px`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 4200);
}

function parseStorage(key, fallback = null) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function openBackdrop(backdrop) {
  backdrop.classList.add('open');
  backdrop.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeBackdrop(backdrop) {
  backdrop.classList.remove('open');
  backdrop.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function openAspiration(category) {
  if (category) modalCategory.value = category;
  openBackdrop(aspirationModal);
  setTimeout(() => modalCategory.focus(), 80);
}

function closeAllModals() {
  [aspirationModal, authModal, achievementModal, achievementDetailModal].forEach((modal) => closeBackdrop(modal));
  document.querySelector('#auth-user').classList.remove('open');
}

document.querySelectorAll('.js-open-modal').forEach((button) => {
  button.addEventListener('click', () => openAspiration(button.dataset.category));
});
document.querySelector('#aspiration-modal .aspiration-close').addEventListener('click', () => closeBackdrop(aspirationModal));
aspirationModal.addEventListener('click', (event) => { if (event.target === aspirationModal) closeBackdrop(aspirationModal); });

document.querySelector('#aspiration-form').addEventListener('submit', (event) => {
  event.preventDefault();
  closeBackdrop(aspirationModal);
  event.target.reset();
  showToast('Aspirasi tersimpan', 'Kode pelacakan demo: SGP-2027-024');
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

const authTitle = document.querySelector('#auth-title');
const authSubtitle = document.querySelector('#auth-subtitle');
function showAuthAlert(message) { authAlert.textContent = message; authAlert.classList.add('show'); }
function clearAuthAlert() { authAlert.textContent = ''; authAlert.classList.remove('show'); }
function setAuthMode(mode = 'login') {
  const isRegister = mode === 'register';
  loginForm.hidden = isRegister;
  registerForm.hidden = !isRegister;
  authTitle.textContent = isRegister ? 'Buat akun SIGAP FEB.' : 'Selamat datang kembali.';
  authSubtitle.textContent = isRegister ? 'Daftar untuk mengirim aspirasi dan memantau tindak lanjutnya.' : 'Masuk untuk mengelola aspirasi dan memantau tindak lanjutmu.';
  document.querySelectorAll('[data-auth-tab]').forEach((tab) => tab.classList.toggle('active', tab.dataset.authTab === mode));
  clearAuthAlert();
}
function openAuth(mode = 'login') {
  setAuthMode(mode);
  openBackdrop(authModal);
  setTimeout(() => document.querySelector(isRegisterMode() ? '#register-name' : '#login-email').focus(), 80);
}
function isRegisterMode() { return !registerForm.hidden; }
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
document.querySelector('.auth-close').addEventListener('click', () => closeBackdrop(authModal));
authModal.addEventListener('click', (event) => { if (event.target === authModal) closeBackdrop(authModal); });
document.querySelector('#user-chip').addEventListener('click', () => authUser.classList.toggle('open'));
document.querySelector('#logout-button').addEventListener('click', () => {
  localStorage.removeItem(sessionStorageKey);
  updateAuthUI();
  showToast('Berhasil keluar', 'Sesi akunmu sudah diakhiri.');
});
document.addEventListener('click', (event) => { if (!authUser.contains(event.target)) authUser.classList.remove('open'); });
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
  closeBackdrop(authModal);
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
  if (password !== confirmPassword) { showAuthAlert('Konfirmasi password belum sama.'); return; }
  if (password.length < 6) { showAuthAlert('Password minimal terdiri dari 6 karakter.'); return; }
  const user = { name, email, password, role };
  localStorage.setItem(authStorageKey, JSON.stringify(user));
  startSession(user);
  closeBackdrop(authModal);
  event.target.reset();
  showToast('Akun berhasil dibuat', 'Kamu sudah masuk ke SIGAP FEB.');
});
document.querySelector('#forgot-password').addEventListener('click', () => showAuthAlert('Fitur reset password akan tersedia setelah backend terhubung.'));
updateAuthUI();

const mobileMenu = document.querySelector('#mobile-menu');
const nav = document.querySelector('#main-nav');
mobileMenu.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  mobileMenu.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
});
nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => nav.classList.remove('open')));

const sectionMenuTrigger = document.querySelector('#section-menu-trigger');
const sectionMenu = document.querySelector('#section-menu');
sectionMenu.querySelectorAll('a').forEach((sourceLink) => {
  const mobileLink = document.createElement('a');
  mobileLink.className = 'mobile-section-link';
  mobileLink.href = sourceLink.href;
  mobileLink.textContent = sourceLink.querySelector('strong')?.textContent.trim() || sourceLink.textContent.trim();
  nav.insertBefore(mobileLink, nav.querySelector('.auth-guest'));
});
sectionMenuTrigger.addEventListener('click', (event) => {
  event.stopPropagation();
  const isOpen = sectionMenu.hidden;
  sectionMenu.hidden = !isOpen;
  sectionMenuTrigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
});
sectionMenu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  sectionMenu.hidden = true;
  sectionMenuTrigger.setAttribute('aria-expanded', 'false');
}));
document.addEventListener('click', (event) => {
  if (!sectionMenu.hidden && !sectionMenu.contains(event.target) && event.target !== sectionMenuTrigger) {
    sectionMenu.hidden = true;
    sectionMenuTrigger.setAttribute('aria-expanded', 'false');
  }
});

document.querySelectorAll('[data-orbit-filter]').forEach((button) => button.addEventListener('click', () => {
  const selected = button.dataset.orbitFilter;
  document.querySelectorAll('[data-orbit-filter]').forEach((item) => item.classList.toggle('active', item === button));
  document.querySelectorAll('.orbit-card').forEach((card) => {
    card.hidden = selected !== 'all' && card.dataset.orbitType !== selected;
  });
}));
document.querySelectorAll('.gallery-set').forEach((set) => {
  const originalTiles = [...set.querySelectorAll('.gallery-tile')];
  originalTiles.forEach((originalTile) => {
    const tile = document.createElement('figure');
    tile.className = 'gallery-tile';
    tile.innerHTML = '<img src="public/assets/pkkmb-feb-2026-aula.jpeg" alt="PKKMB FEB 2026 di aula" /><figcaption><strong>PKKMB FEB 2026</strong></figcaption>';
    originalTile.after(tile);
  });
});
document.querySelectorAll('.js-demo-toast').forEach((button) => button.addEventListener('click', () => {
  const page = button.closest('#orbit') ? 'orbit.html' : button.closest('#pengumuman') ? 'pengumuman.html' : button.closest('#oprec') ? 'oprec.html' : '';
  if (page) {
    window.location.href = page;
    return;
  }
  showToast('Segera hadir', button.dataset.toast || 'Informasi ini sedang disiapkan.');
}));

const achievementGrid = document.querySelector('#achievement-grid');
function makeAchievementInteractive(card) {
  card.tabIndex = 0;
  card.setAttribute('role', 'button');
  card.setAttribute('aria-label', 'Lihat detail prestasi');
}
function renderAchievement(item) {
  const initials = item.name.split(' ').map((word) => word[0]).slice(0, 2).join('').toUpperCase();
  const image = item.image ? `<img src="${item.image}" alt="Foto ${item.name}" />` : `<span>${initials}</span>`;
  const card = document.createElement('article');
  card.className = 'achievement-card';
  card.innerHTML = `<div class="achievement-photo uploaded-photo">${image}</div><div class="achievement-content"><span class="achievement-tag">MAHASISWA BERPRESTASI</span><h3>${escapeHtml(item.name)}</h3><p>${escapeHtml(item.title)}</p><small>${escapeHtml(item.study)} · Angkatan ${escapeHtml(item.year)}</small></div>`;
  makeAchievementInteractive(card);
  const sets = [...document.querySelectorAll('#achievement-grid .achievement-set')];
  if (sets.length) {
    sets.forEach((set, index) => set.prepend(index === 0 ? card : card.cloneNode(true)));
    return;
  }
  achievementGrid.prepend(card);
}
function escapeHtml(value) { return String(value).replace(/[&<>'"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char])); }
function openAchievement() { achievementImageData = ''; document.querySelector('#achievement-preview').innerHTML = '<span><svg><use href="#icon-upload" /></svg> Preview foto</span>'; openBackdrop(achievementModal); }
document.querySelectorAll('.js-open-achievement').forEach((button) => button.addEventListener('click', openAchievement));
document.querySelector('.achievement-close').addEventListener('click', () => closeBackdrop(achievementModal));
achievementModal.addEventListener('click', (event) => { if (event.target === achievementModal) closeBackdrop(achievementModal); });
document.querySelector('#achievement-photo').addEventListener('change', (event) => {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.addEventListener('load', () => {
    achievementImageData = reader.result;
    document.querySelector('#achievement-preview').innerHTML = `<img src="${achievementImageData}" alt="Preview foto prestasi" />`;
  });
  reader.readAsDataURL(file);
});
document.querySelector('#achievement-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const item = { name: document.querySelector('#achievement-name').value.trim(), study: document.querySelector('#achievement-study').value.trim(), year: document.querySelector('#achievement-year').value.trim(), title: document.querySelector('#achievement-title-input').value.trim(), image: achievementImageData };
  const saved = parseStorage(achievementsStorageKey, []);
  localStorage.setItem(achievementsStorageKey, JSON.stringify([item, ...saved].slice(0, 12)));
  renderAchievement(item);
  closeBackdrop(achievementModal);
  event.target.reset();
  showToast('Prestasi ditambahkan', 'Kabar baik sudah masuk ke feed FEB.');
});
parseStorage(achievementsStorageKey, []).slice().reverse().forEach(renderAchievement);

const achievementDetailImage = document.querySelector('#achievement-detail-image');
const achievementDetailName = document.querySelector('#achievement-detail-name');
const achievementDetailTitle = document.querySelector('#achievement-detail-title');
const achievementDetailStudy = document.querySelector('#achievement-detail-study');
function openAchievementDetail(card) {
  const image = card.querySelector('.achievement-photo img');
  const name = card.querySelector('.achievement-content h3');
  const title = card.querySelector('.achievement-content p');
  const study = card.querySelector('.achievement-content small');
  achievementDetailImage.hidden = !image;
  if (image) {
    achievementDetailImage.src = image.src;
    achievementDetailImage.alt = `Foto ${name ? name.textContent : 'mahasiswa berprestasi'}`;
  }
  if (name) achievementDetailName.textContent = name.textContent;
  if (title) achievementDetailTitle.textContent = title.textContent;
  if (study) achievementDetailStudy.textContent = study.textContent;
  openBackdrop(achievementDetailModal);
}
document.querySelectorAll('.achievement-card').forEach(makeAchievementInteractive);
achievementGrid.addEventListener('click', (event) => {
  const card = event.target.closest('.achievement-card');
  if (card) openAchievementDetail(card);
});
achievementGrid.addEventListener('keydown', (event) => {
  if ((event.key === 'Enter' || event.key === ' ') && event.target.classList.contains('achievement-card')) {
    event.preventDefault();
    openAchievementDetail(event.target);
  }
});
document.querySelector('.achievement-detail-close').addEventListener('click', () => closeBackdrop(achievementDetailModal));
achievementDetailModal.addEventListener('click', (event) => { if (event.target === achievementDetailModal) closeBackdrop(achievementDetailModal); });

document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeAllModals(); });
const sections = [...document.querySelectorAll('main section[id]')];
const navLinks = [...document.querySelectorAll('.main-nav > a')];
const observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) navLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`)); }), { rootMargin: '-35% 0px -55% 0px' });
sections.forEach((section) => observer.observe(section));
