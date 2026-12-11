/**
 * navbar.js
 * Home page navbar: scroll state + CSS-driven right-drawer menu.
 * Animation is 100% CSS — JS only toggles .active class.
 */
(function () {
    const navbar      = document.getElementById('navbar');
    const navToggle   = document.getElementById('navToggle');
    const mobileMenu  = document.getElementById('mobileMenu');
    const mobileClose = document.getElementById('mobileClose');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');
    let menuOpen      = false;

    if (!navToggle || !mobileMenu || !mobileClose) return;

    /* ── Scroll state ──────────────────────────────────────── */
    if (navbar) {
        window.addEventListener('scroll', () => {
            navbar.classList.toggle('scrolled', window.scrollY > 60);
        }, { passive: true });
    }

    /* ── Open ───────────────────────────────────────────────── */
    function openMenu() {
        if (menuOpen) return;
        menuOpen = true;
        mobileMenu.classList.add('active');
        navToggle.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    /* ── Close ──────────────────────────────────────────────── */
    function closeMenu() {
        if (!menuOpen) return;
        menuOpen = false;
        mobileMenu.classList.remove('active');
        navToggle.classList.remove('open');
        document.body.style.overflow = '';
    }

    /* ── Listeners ──────────────────────────────────────────── */
    navToggle.addEventListener('click',  () => menuOpen ? closeMenu() : openMenu());
    mobileClose.addEventListener('click', closeMenu);
    mobileLinks.forEach(link => link.addEventListener('click', closeMenu));

    /* Tap on backdrop (outside panel) = close */
    mobileMenu.addEventListener('click', e => {
        if (e.target === mobileMenu) closeMenu();
    });

    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && menuOpen) closeMenu();
    });
})();
