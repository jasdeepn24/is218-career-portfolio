const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.getElementById('primary-nav');
const compact = window.matchMedia('(max-width: 54rem)');

function setOpen(open) {
  menuToggle.setAttribute('aria-expanded', String(open));
  navigation.hidden = compact.matches && !open;
}

function syncLayout() {
  menuToggle.hidden = !compact.matches;
  setOpen(false);
}

menuToggle.addEventListener('click', () => setOpen(navigation.hidden));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && compact.matches && !navigation.hidden) {
    setOpen(false);
    menuToggle.focus();
  }
});
compact.addEventListener('change', syncLayout);
syncLayout();
