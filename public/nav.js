(function () {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.site-nav');
  if (!toggle || !nav) return;

  function closeNav() {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  }

  toggle.addEventListener('click', function () {
    const isOpen = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  nav.addEventListener('click', function (event) {
    const target = event.target;
    if (target && target.tagName === 'A') {
      closeNav();
    }
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth > 900) {
      closeNav();
    }
  });
})();
