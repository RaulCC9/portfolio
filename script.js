const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
const root = document.documentElement, nav = $('#nav'), menu = $('#menu');

// Tema claro/escuro (lembrado entre as duas páginas)
try { const t = localStorage.getItem('tema'); if (t) root.dataset.theme = t; } catch {}
$('#theme').addEventListener('click', () => {
  const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme = dark ? 'light' : 'dark';
  try { localStorage.setItem('tema', root.dataset.theme); } catch {}
});

// Idioma: o texto em português fica na página, o inglês fica em data-en
const textos = [...$$('[data-en]')].map(el => ({ el, pt: el.innerHTML, en: el.dataset.en }));
let idioma = 'pt';
try { idioma = localStorage.getItem('idioma') || 'pt'; } catch {}
function aplicarIdioma() {
  const en = idioma === 'en';
  textos.forEach(t => t.el.innerHTML = en ? t.en : t.pt);
  root.lang = en ? 'en' : 'pt-BR';
  $('#lang').textContent = en ? 'Português' : 'English';
  if ($('#status')) $('#status').textContent = '';
}
$('#lang').addEventListener('click', () => {
  idioma = idioma === 'en' ? 'pt' : 'en';
  try { localStorage.setItem('idioma', idioma); } catch {}
  aplicarIdioma();
});
aplicarIdioma();

// Menu no celular
function setMenu(open) { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); }
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', () => setMenu(false));

// Copiar e-mail
if ($('#copy')) $('#copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText($('#email').textContent);
    $('#status').textContent = idioma === 'en' ? 'Email copied.' : 'E-mail copiado.';
  } catch {
    getSelection().selectAllChildren($('#email'));
    $('#status').textContent = idioma === 'en' ? 'Email selected. Copy it with your keyboard or menu.' : 'E-mail selecionado. Copie com o teclado ou o menu.';
  }
});

$('#year').textContent = new Date().getFullYear();
