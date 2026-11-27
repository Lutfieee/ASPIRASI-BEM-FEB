const siteFavicon = document.querySelector('link[rel~="icon"]') || document.createElement('link');
siteFavicon.rel = 'icon';
siteFavicon.type = 'image/png';
siteFavicon.href = 'public/assets/bem-feb-logo.png';
document.head.appendChild(siteFavicon);

const menuTrigger = document.querySelector('.section-menu-trigger');
const sectionMenu = document.querySelector('.section-menu');
const detailNav = document.querySelector('.page-detail-nav');
const navPill = document.querySelector('.nav-pill');

if (detailNav && sectionMenu) {
  sectionMenu.querySelectorAll('a').forEach((sourceLink) => {
    const mobileLink = document.createElement('a');
    mobileLink.className = 'mobile-section-link';
    mobileLink.href = sourceLink.href;
    mobileLink.textContent = sourceLink.querySelector('strong')?.textContent.trim() || sourceLink.textContent.trim();
    detailNav.insertBefore(mobileLink, detailNav.querySelector('.auth-guest'));
  });
}

let mobileDetailToggle;
if (detailNav && navPill) {
  mobileDetailToggle = document.createElement('button');
  mobileDetailToggle.className = 'mobile-menu detail-mobile-menu';
  mobileDetailToggle.type = 'button';
  mobileDetailToggle.setAttribute('aria-label', 'Buka menu');
  mobileDetailToggle.setAttribute('aria-expanded', 'false');
  navPill.appendChild(mobileDetailToggle);

  mobileDetailToggle.addEventListener('click', () => {
    const isOpen = detailNav.classList.toggle('open');
    mobileDetailToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    if (isOpen && sectionMenu) sectionMenu.hidden = true;
  });

  detailNav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    detailNav.classList.remove('open');
    mobileDetailToggle.setAttribute('aria-expanded', 'false');
  }));
}

if (menuTrigger && sectionMenu) {
  menuTrigger.addEventListener('click', (event) => {
    event.preventDefault();
    event.stopPropagation();
    const isOpen = sectionMenu.hidden;
    sectionMenu.hidden = !isOpen;
    menuTrigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    if (isOpen && detailNav && mobileDetailToggle) {
      detailNav.classList.remove('open');
      mobileDetailToggle.setAttribute('aria-expanded', 'false');
    }
  });

  sectionMenu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    sectionMenu.hidden = true;
    menuTrigger.setAttribute('aria-expanded', 'false');
  }));

  document.addEventListener('click', (event) => {
    if (detailNav && mobileDetailToggle && !detailNav.contains(event.target) && event.target !== mobileDetailToggle) {
      detailNav.classList.remove('open');
      mobileDetailToggle.setAttribute('aria-expanded', 'false');
    }
    if (!sectionMenu.hidden && !sectionMenu.contains(event.target) && event.target !== menuTrigger) {
      sectionMenu.hidden = true;
      menuTrigger.setAttribute('aria-expanded', 'false');
    }
  });
}
