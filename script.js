(() => {
  const nav = document.getElementById('site-nav');
  const menuToggle = document.getElementById('menu-toggle');
  const languageToggle = document.getElementById('language-toggle');
  const yearElement = document.getElementById('year');

  yearElement.textContent = String(new Date().getFullYear());

  menuToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }));

  let language = 'en';
  languageToggle.addEventListener('click', () => {
    language = language === 'en' ? 'es' : 'en';
    document.documentElement.lang = language;
    document.querySelectorAll('[data-en][data-es]').forEach(el => {
      // Static, author-written translations. No user-controlled HTML is involved.
      el.innerHTML = el.dataset[language];
    });
    languageToggle.textContent = language === 'en' ? 'ES' : 'EN';
    languageToggle.setAttribute('aria-label', language === 'en' ? 'Switch language to Spanish' : 'Cambiar idioma a inglés');
    document.title = language === 'en'
      ? 'Juan Diego Castro Pinilla — Software, AI & Cybersecurity'
      : 'Juan Diego Castro Pinilla — Desarrollo, IA y Ciberseguridad';
  });

  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px 25px 0px' });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  } else {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('in-view'));
  }
})();
