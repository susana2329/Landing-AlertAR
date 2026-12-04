(() => {
    const d = document, nav = d.querySelector('nav'), btn = d.querySelector('nav .nbtn'), menu = d.querySelector('nav .links');
    if (!nav || !btn || !menu) return;
    const set = o => {
        menu.classList.toggle('open', o);
        btn.setAttribute('aria-expanded', o);
        btn.setAttribute('aria-label', o ? 'Cerrar menú' : 'Abrir menú');
        if (o) {
            menu.style.top = '0px';
            const base = menu.getBoundingClientRect().top;
            menu.style.top = (nav.getBoundingClientRect().bottom - base) + 'px';
        }
    };
    btn.addEventListener('click', () => set(!menu.classList.contains('open')));
    d.addEventListener('click', e => {
        if (!menu.classList.contains('open') || e.target.closest('.nbtn')) return;
        if (e.target.closest('nav .links a') || !e.target.closest('nav')) set(false);
    }, true);
    d.addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
    matchMedia('(min-width:961px)').addEventListener('change', e => { if (e.matches) set(false); });
})();