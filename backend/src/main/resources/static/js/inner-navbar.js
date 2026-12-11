/**
 * inner-navbar.js  v4 — FINAL
 * ─────────────────────────────────────────────────────────────────────
 * 1. Cinematic red curtain page transition (entry + exit)
 * 2. Smart scroll-hide / reveal navbar
 * 3. Active page auto-detection
 * 4. Right-drawer mobile menu — CSS-driven animation (no inline styles)
 * ─────────────────────────────────────────────────────────────────────
 */
(function () {
    'use strict';
    if (!document.body.classList.contains('inner-page')) return;

    /* ─── DOM refs ──────────────────────────────────────────── */
    const navbar       = document.getElementById('navbar');
    const navToggle    = document.getElementById('navToggle');
    const mobileMenu   = document.getElementById('mobileMenu');
    const mobileClose  = document.getElementById('mobileClose');
    const mobileLinks  = document.querySelectorAll('.mobile-nav-link');
    const desktopLinks = document.querySelectorAll('.nav-link');

    let menuOpen    = false;
    let lastScrollY = 0;
    let ticking     = false;

    /* ══════════════════════════════════════════════════════════
       1. CINEMATIC RED CURTAIN — PAGE TRANSITION
       Entry: curtain is visible on load, then wipes UP
       Exit:  curtain sweeps in from bottom before navigation
    ══════════════════════════════════════════════════════════ */
    (function initPageTransition() {
        /* ── Entry curtain: REMOVED. Unified page-loader handles entry now. ── */

        /* ── Exit curtain: sweeps in on link click ── */
        document.addEventListener('click', e => {
            const anchor = e.target.closest('a[href]');
            if (!anchor) return;

            const href = anchor.getAttribute('href') || '';
            if (anchor.target === '_blank') return;
            if (href.startsWith('#'))       return;
            if (href.startsWith('mailto:') || href.startsWith('tel:')) return;
            if (href.startsWith('http') && !href.includes(location.hostname)) return;

            e.preventDefault();
            const dest = anchor.href;

            const exit = document.createElement('div');
            Object.assign(exit.style, {
                position:   'fixed',
                inset:      '0',
                zIndex:     '9999',
                background: '#6B1421',
                transform:  'translateY(100%)',
                transition: 'transform 0.80s cubic-bezier(0.76, 0, 0.24, 1)',
                pointerEvents: 'all',
            });
            document.body.appendChild(exit);

            requestAnimationFrame(() => requestAnimationFrame(() => {
                exit.style.transform = 'translateY(0%)';
                setTimeout(() => { window.location.href = dest; }, 820);
            }));
        });
    })();

    /* ══════════════════════════════════════════════════════════
       2. ACTIVE PAGE AUTO-DETECTION
    ══════════════════════════════════════════════════════════ */
    (function setActiveLinks() {
        const pathMap = {
            '/about':     'about',
            '/services':  'services',
            '/portfolio': 'portfolio',
            '/contact':   'contact'
        };
        const page = pathMap[window.location.pathname];
        if (!page) return;
        [...desktopLinks, ...mobileLinks].forEach(link => {
            if ((link.getAttribute('href') || '') === `/${page}`) {
                link.classList.add('active');
            }
        });
    })();

    /* ══════════════════════════════════════════════════════════
       3. SMART SCROLL HIDE / REVEAL
    ══════════════════════════════════════════════════════════ */
    window.addEventListener('scroll', () => {
        if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
    }, { passive: true });

    function onScroll() {
        const y = window.scrollY;
        if (!navbar) { ticking = false; return; }

        navbar.classList.toggle('scrolled', y > 60);

        if (!menuOpen && y > 120) {
            if (y > lastScrollY + 6)  navbar.classList.add('nav-hidden');
            else if (y < lastScrollY - 4) navbar.classList.remove('nav-hidden');
        } else if (y <= 120) {
            navbar.classList.remove('nav-hidden');
        }

        lastScrollY = y;
        ticking = false;
    }

    /* ══════════════════════════════════════════════════════════
       4. RIGHT-DRAWER MOBILE MENU
       Animation is 100% CSS-driven via .active class.
       JS only toggles the class — zero inline style manipulation.
    ══════════════════════════════════════════════════════════ */
    function openMenu() {
        if (menuOpen) return;
        menuOpen = true;
        mobileMenu.classList.add('active');
        navToggle.classList.add('open');
        navbar.classList.remove('nav-hidden');
        document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
        if (!menuOpen) return;
        menuOpen = false;
        mobileMenu.classList.remove('active');
        navToggle.classList.remove('open');
        document.body.style.overflow = '';
    }

    /* ── Event wiring ───────────────────────────────────────── */
    if (navToggle)   navToggle.addEventListener('click',  () => menuOpen ? closeMenu() : openMenu());
    if (mobileClose) mobileClose.addEventListener('click', closeMenu);

    mobileLinks.forEach(link => link.addEventListener('click', closeMenu));

    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && menuOpen) closeMenu();
    });

    /* Tap on dark backdrop area (outside the panel) = close */
    if (mobileMenu) {
        mobileMenu.addEventListener('click', e => {
            if (e.target === mobileMenu) closeMenu();
        });
    }

})();
