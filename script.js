document.getElementById('year').textContent = new Date().getFullYear();
const langButtons = document.querySelectorAll('.lang');
function setLanguage(lang){
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-es][data-eu]').forEach(el=>{
    const value = el.dataset[lang];
    if(value !== undefined) el.innerHTML = value;
  });
  langButtons.forEach(btn=>{
    const active = btn.dataset.lang === lang;
    btn.classList.toggle('active',active);
    btn.setAttribute('aria-pressed',String(active));
  });
  try{localStorage.setItem('oinez-language',lang)}catch(e){}
}
langButtons.forEach(btn=>btn.addEventListener('click',()=>setLanguage(btn.dataset.lang)));
try{setLanguage(localStorage.getItem('oinez-language') || 'es')}catch(e){setLanguage('es')}
const toggle=document.querySelector('.menu-toggle');
toggle.addEventListener('click',()=>{
  const nav=document.querySelector('.site-header nav');
  const open=nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded',String(open));
});
document.querySelectorAll('.site-header nav a').forEach(a=>a.addEventListener('click',()=>{
  document.querySelector('.site-header nav').classList.remove('open');
  toggle.setAttribute('aria-expanded','false');
}));
