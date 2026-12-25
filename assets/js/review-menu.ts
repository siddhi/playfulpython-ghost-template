
const toggle = document.querySelector<HTMLButtonElement>('.review-toggle');
const menu = document.getElementById('review-menu');

if (toggle && menu) {
  const mobile = matchMedia('(width < 768px)');
  const setOpen = (open: boolean) => {
    toggle.hidden = !mobile.matches;
    toggle.setAttribute('aria-expanded', String(open));
    menu.hidden = mobile.matches && !open;
  };

  setOpen(false);
  mobile.addEventListener('change', () => setOpen(false));
  toggle.addEventListener('click', () => setOpen(menu.hidden));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && mobile.matches && !menu.hidden) {
      setOpen(false);
      toggle.focus();
    }
  });
}
