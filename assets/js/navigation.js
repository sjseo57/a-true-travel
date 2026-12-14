document.querySelectorAll('.nav-works').forEach(nav => {
  const button = nav.querySelector('.works-toggle');
  const menu = nav.querySelector('.works-menu');
  const setOpen = open => {
    nav.classList.toggle('is-open', open);
    menu.hidden = !open;
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? '작업 목록 닫기' : '작업 목록 펼치기');
  };
  button.addEventListener('click', () => setOpen(menu.hidden));
  nav.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !menu.hidden) {
      e.preventDefault();
      setOpen(false);
      button.focus();
    }
  });
  nav.addEventListener('focusout', e => {
    if (!nav.contains(e.relatedTarget)) setOpen(false);
  });
  document.addEventListener('pointerdown', e => {
    if (!nav.contains(e.target)) setOpen(false);
  });
});
