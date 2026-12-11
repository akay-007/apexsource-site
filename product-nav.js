(() => {
  const language = document.getElementById('product-language');
  const toggle = document.getElementById('nav-toggle');
  language.addEventListener('change', () => {
    const url = new URL(language.selectedOptions[0].dataset.href, location.href);
    url.hash = location.hash;
    location.assign(url);
  });
  toggle.addEventListener('click', () => {
    toggle.setAttribute('aria-expanded', String(toggle.getAttribute('aria-expanded') !== 'true'));
  });
})();
