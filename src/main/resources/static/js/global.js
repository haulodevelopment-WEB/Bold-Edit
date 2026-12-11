/**
 * global.js — Unified cinematic logic for Bold Edit LLP.
 * Handles Custom Cursor, Magnetic effects, and page transitions.
 * NOTE: Lenis smooth scroll is initialized in smooth-scroll.js — do NOT create another instance here.
 */
document.addEventListener('DOMContentLoaded', () => {

    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
        console.warn('global.js: GSAP not loaded, skipping animations.');
        return;
    }

    gsap.registerPlugin(ScrollTrigger);

    /* ── Sync Lenis with ScrollTrigger (if lenis initialized) ───── */
    if (window.lenis) {
        window.lenis.on('scroll', ScrollTrigger.update);
    }



    /* ── Magnetic Effects ──────────────────────────────────────── */
    const magneticElements = document.querySelectorAll(
        '.cta-btn, .action-circle, .svc-action-btn, .brand-action-btn, .pf-action, .form-submit-btn, .filter-btn'
    );
    magneticElements.forEach(el => {
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width  / 2;
            const y = e.clientY - rect.top  - rect.height / 2;
            gsap.to(el, { x: x * 0.35, y: y * 0.35, duration: 0.6, ease: 'power3.out' });
        });
        el.addEventListener('mouseleave', () => {
            gsap.to(el, { x: 0, y: 0, duration: 1.2, ease: 'elastic.out(1, 0.3)' });
        });
    });

    /* ── 3D Cinematic Card Tilt ─────────────────────────────────── */
    const cards = document.querySelectorAll(
        '.project-card, .service-card, .brand-panel-inner, .portfolio-card, .contact-info-card'
    );
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect   = card.getBoundingClientRect();
            const rotateX = ((e.clientY - rect.top  - rect.height / 2) / (rect.height / 2)) * -4;
            const rotateY = ((e.clientX - rect.left - rect.width  / 2) / (rect.width  / 2)) *  4;
            gsap.to(card, { rotationX: rotateX, rotationY: rotateY, transformPerspective: 1200, duration: 0.8, ease: 'power2.out' });
        });
        card.addEventListener('mouseleave', () => {
            gsap.to(card, { rotationX: 0, rotationY: 0, duration: 1.5, ease: 'power3.out' });
        });
    });

    /* ── Navbar scroll behavior ─────────────────────────────────── */
    const navbar = document.getElementById('navbar');
    if (navbar) {
        ScrollTrigger.create({
            start: 'top -60',
            onUpdate: (self) => navbar.classList.toggle('scrolled', self.progress > 0)
        });
    }

    /* ── Page Transitions ───────────────────────────────────────── */
    // Note: Removed global black page transition.
    // Inner pages use the red curtain in inner-navbar.js
    // Homepage uses the red loader in loader.js
});

