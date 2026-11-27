const siteFavicon = document.querySelector('link[rel~="icon"]') || document.createElement('link');
siteFavicon.rel = 'icon';
siteFavicon.type = 'image/png';
siteFavicon.href = 'public/assets/bem-feb-logo.png';
document.head.appendChild(siteFavicon);

const menuTrigger = document.querySelector('.section-menu-trigger');
const sectionMenu = document.querySelector('.section-menu');

if (menuTrigger && sectionMenu) {
  const sectionMenuGrid = sectionMenu.querySelector('.section-menu-grid');
  const primarySections = [
    ['Beranda', 'index.html#beranda', 'Ringkasan gerakan SIGAP FEB.'],
    ['Tentang Kami', 'tentang.html', 'Visi, misi, dan sejarah FEB.'],
    ['Aspirasi', 'index.html#aspirasi', 'Sampaikan suara dan keresahan.'],
    ['Program kerja', 'index.html#program', 'Fokus program kerja SIGAP FEB.'],
    ['Prestasi', 'index.html#prestasi', 'Kabar mahasiswa berprestasi.']
  ];

  primarySections.slice().reverse().forEach(([label, href, description]) => {
    const link = document.createElement('a');
    link.className = 'mobile-menu-link';
    link.href = href;
    link.innerHTML = `<strong>${label}</strong><small>${description}</small>`;
    sectionMenuGrid.prepend(link);
  });

  menuTrigger.addEventListener('click', (event) => {
    event.preventDefault();
    event.stopPropagation();
    const isOpen = sectionMenu.hidden;
    sectionMenu.hidden = !isOpen;
    menuTrigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  sectionMenu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    sectionMenu.hidden = true;
    menuTrigger.setAttribute('aria-expanded', 'false');
  }));

  document.addEventListener('click', (event) => {
    if (!sectionMenu.hidden && !sectionMenu.contains(event.target) && event.target !== menuTrigger) {
      sectionMenu.hidden = true;
      menuTrigger.setAttribute('aria-expanded', 'false');
    }
  });
}
