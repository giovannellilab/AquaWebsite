(function () {
  'use strict';
  const button = document.querySelector('.nav-toggle');
  const nav = document.getElementById('primary-nav');
  if (!button || !nav) return;
  const mobile = window.matchMedia('(max-width: 1280px)');
  function setOpen(open) {
    button.setAttribute('aria-expanded', String(open));
    button.textContent = open ? 'Close menu' : 'Menu';
    nav.classList.toggle('is-open', open);
  }
  function sync() {
    button.hidden = !mobile.matches;
    nav.classList.toggle('is-collapsible', mobile.matches);
    setOpen(false);
  }
  button.addEventListener('click', () => setOpen(button.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      button.focus();
    }
  });
  mobile.addEventListener('change', sync);
  sync();
})();
