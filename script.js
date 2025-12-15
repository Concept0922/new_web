document.addEventListener('DOMContentLoaded', function () {
  const burger = document.getElementById('burger');
  const overlay = document.getElementById('burgerOverlay');
  const closeBtn = document.getElementById('burgerClose');
  const focusableSelectors = 'a, button';
  let lastFocused = null;

  function openMenu() {
    overlay.style.display = 'flex';
    overlay.classList.add('open');
    burger.setAttribute('aria-expanded', 'true');
    lastFocused = document.activeElement;
    const firstLink = overlay.querySelector(focusableSelectors);
    if (firstLink) firstLink.focus();
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    overlay.classList.remove('open');
    overlay.style.display = 'none';
    burger.setAttribute('aria-expanded', 'false');
    if (lastFocused) lastFocused.focus();
    document.body.style.overflow = '';
  }

  if (burger && overlay) {
    burger.addEventListener('click', openMenu);
    if (closeBtn) closeBtn.addEventListener('click', closeMenu);

    const burgerLinks = overlay.querySelectorAll('.burger-nav a');
    burgerLinks.forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', function (e) {
      if (overlay.classList.contains('open')) {
        if (e.key === 'Escape') closeMenu();
      }
    });
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) closeMenu();
    });
  }
});
