const menu = document.querySelector('#menu');
const header = document.querySelector('.site-header');
const links = document.querySelector('#main-nav');

menu.hidden = false;
header.classList.add('has-menu');

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  links.classList.toggle('open', open);
}

menu.addEventListener('click', () => setMenu(!links.classList.contains('open')));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('focusin', event => {
  if (!header.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && links.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
window.addEventListener('pageshow', () => setMenu(false));
