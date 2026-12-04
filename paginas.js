(() => {
    const $ = (s, r = document) => r.querySelector(s);
    const $$ = (s, r = document) => [...r.querySelectorAll(s)];
    const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

    const bg = $('.burger'), nv = $('#pnav');
    if (bg && nv) {
        bg.addEventListener('click', () => bg.setAttribute('aria-expanded', nv.classList.toggle('open')));
        $$('a', nv).forEach(a => a.addEventListener('click', () => { nv.classList.remove('open'); bg.setAttribute('aria-expanded', 'false'); }));
    }

    const rn = $('.rain');
    if (rn && !calm) {
        for (let i = 0; i < 38; i++) {
            const d = document.createElement('i');
            d.style.cssText = `left:${Math.random() * 100}%;height:${40 + Math.random() * 50}px;opacity:${0.3 + Math.random() * 0.6};animation-duration:${1.4 + Math.random() * 1.6}s;animation-delay:${-Math.random() * 3}s`;
            rn.appendChild(d);
        }
    }

    $$('.tabs').forEach(t => {
        const bs = $$('button', t), ps = $$('.panel');
        const go = b => {
            bs.forEach(x => x.setAttribute('aria-selected', x === b));
            ps.forEach(p => p.classList.toggle('on', p.id === b.dataset.t));
        };
        bs.forEach(b => b.addEventListener('click', () => { go(b); history.replaceState(null, '', '#' + b.dataset.t); }));
        const h = bs.find(b => '#' + b.dataset.t === location.hash);
        if (h) go(h);
    });

    if (!calm) $$('[data-tilt]').forEach(c => {
        c.addEventListener('pointermove', e => {
            const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
            c.style.transform = `perspective(800px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg) translateY(-4px)`;
        });
        c.addEventListener('pointerleave', () => { c.style.transform = ''; });
    });

    const f = $('#cf');
    if (f) {
        const q = new URLSearchParams(location.search).get('motivo');
        if (q) [...f.t.options].forEach(o => { if (o.value === q) f.t.value = q; });
        f.addEventListener('submit', e => {
            e.preventDefault();
            const d = new FormData(f);
            const body = `Nombre: ${d.get('n')}\nEmail: ${d.get('e')}\n\n${d.get('m')}`;
            location.href = `mailto:${f.dataset.mail}?subject=${encodeURIComponent('[AlertAR] ' + d.get('t'))}&body=${encodeURIComponent(body)}`;
            $('.ok', f).hidden = false;
        });
    }
})();