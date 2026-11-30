const toggle = document.querySelector('.menu-toggle');
const navigation = document.getElementById('primary-nav');
const header = document.querySelector('.header-row');

function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  toggle.textContent = open ? 'Close menu' : 'Menu';
  navigation.classList.toggle('is-open', open);
}

header.classList.add('has-menu');
toggle.hidden = false;
toggle.addEventListener('click', () => {
  setMenu(toggle.getAttribute('aria-expanded') !== 'true');
});
header.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    toggle.focus();
  }
});
