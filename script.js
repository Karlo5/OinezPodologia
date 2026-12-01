// Año del pie de página: solo se actualiza si existe ese elemento.
const yearElement = document.getElementById('year');
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// Selector de idioma: funciona en todas las páginas que incluyan los botones.
const langButtons = document.querySelectorAll('.lang');

function setLanguage(lang) {
  if (lang !== 'es' && lang !== 'eu') lang = 'es';

  document.documentElement.lang = lang;

  document.querySelectorAll('[data-es][data-eu]').forEach(el => {
    const value = el.getAttribute('data-' + lang);
    if (value !== null) el.innerHTML = value;
  });

  langButtons.forEach(btn => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  try {
    localStorage.setItem('oinez-language', lang);
  } catch (e) {
    // La página sigue funcionando aunque el navegador bloquee localStorage.
  }
}

langButtons.forEach(btn => {
  btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
});

let savedLanguage = 'es';
try {
  savedLanguage = localStorage.getItem('oinez-language') || 'es';
} catch (e) {
  // Se utiliza español como idioma predeterminado.
}
setLanguage(savedLanguage);

// Menú móvil: solo existe en la página principal.
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-header nav');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });

  nav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}
