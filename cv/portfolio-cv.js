(() => {
  const button = document.querySelector('.cv-menu');
  const nav = document.getElementById('cv-nav');
  if (!button || !nav) return;
  document.querySelector('.cv-header').classList.add('cv-menu-enabled');
  const setOpen = (open) => {
    nav.classList.toggle('is-open', open);
    button.setAttribute('aria-expanded', String(open));
  };
  button.addEventListener('click', () => {
    const open = button.getAttribute('aria-expanded') !== 'true';
    setOpen(open);
    if (open) nav.querySelector('a')?.focus({preventScroll: true});
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      setOpen(false);
      button.focus();
    }
  });
  document.addEventListener('click', (event) => {
    if (!nav.contains(event.target) && !button.contains(event.target)) setOpen(false);
  });
  nav.querySelectorAll('a[href^="#"]').forEach((link) => link.addEventListener('click', () => {
    if (!nav.classList.contains('is-open')) return;
    setOpen(false);
    const section = document.getElementById(link.hash.slice(1));
    if (section) {
      section.setAttribute('tabindex', '-1');
      section.focus({preventScroll: true});
    }
  }));
  const desktop = window.matchMedia('(min-width: 1101px)');
  desktop.addEventListener('change', () => setOpen(false));
})();
