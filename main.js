// NAV SCROLL
const hdr = document.getElementById('hdr');
window.addEventListener('scroll', () => hdr.classList.toggle('scrolled', scrollY > 40), { passive: true });

// MOBILE MENU
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
menuBtn.addEventListener('click', () => {
    const open = mobileMenu.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open);
    menuBtn.textContent = open ? '✕' : '☰';
});
mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    menuBtn.textContent = '☰';
}));

// SMOOTH SCROLL
document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const t = document.querySelector(a.getAttribute('href'));
    if (t) { e.preventDefault(); window.scrollTo({ top: t.offsetTop - 70, behavior: 'smooth' }) }
});

// REVEAL (disconnect after all visible)
const obs = new IntersectionObserver((entries, ob) => {
    entries.forEach(en => {
        if (en.isIntersecting) { en.target.classList.add('active'); ob.unobserve(en.target) }
    });
}, { threshold: .1 });
document.querySelectorAll('.reveal').forEach(el => obs.observe(el));

// BEFORE/AFTER
const ba = document.querySelector('.ba-wrap');
if (ba) {
    const before = ba.querySelector('.ba-before');
    const slider = ba.querySelector('.ba-slider');
    let dragging = false;

    const setPos = x => {
        const r = ba.getBoundingClientRect();
        const p = Math.max(0, Math.min(x - r.left, r.width));
        const pct = (p / r.width * 100).toFixed(2) + '%';
        before.style.width = pct;
        slider.style.left = pct;
    };

    ba.addEventListener('mousedown', () => dragging = true);
    window.addEventListener('mouseup', () => dragging = false);
    window.addEventListener('mousemove', e => { if (dragging) setPos(e.clientX) });
    ba.addEventListener('touchmove', e => setPos(e.touches[0].clientX), { passive: true });
    ba.addEventListener('click', e => setPos(e.clientX));
}

// FORM
function handleForm(e) {
    e.preventDefault();
    const btn = e.target.querySelector('button');
    btn.textContent = 'Sent! ✓';
    btn.style.opacity = '.7';
    btn.disabled = true;
    e.target.reset();
}