const menuTrigger = document.querySelector('.section-menu-trigger');
const sectionMenu = document.querySelector('.section-menu');

if (menuTrigger && sectionMenu) {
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
