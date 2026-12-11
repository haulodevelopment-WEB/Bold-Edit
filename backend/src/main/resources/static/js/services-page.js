/**
 * services-page.js — GSAP + Lenis cinematic animation system
 * for the Bold Edit LLP Services page.
 */
document.addEventListener('DOMContentLoaded', () => {

    gsap.registerPlugin(ScrollTrigger);



    /* ── Hero Entrance ── */
    const heroTl = gsap.timeline({ delay: 0.3 });

    heroTl
        .to('.sp-hero-heading .sp-line-inner', {
            y: '0%', rotationZ: 0, duration: 1.8, stagger: 0.2, ease: 'expo.out'
        })
        .to('.sp-hero-sub', { opacity: 0.75, y: 0, duration: 1.2, ease: 'expo.out' }, '-=0.8')
        .to('.sp-hero-scroll-hint', { opacity: 1, duration: 1, ease: 'expo.out' }, '-=0.6')
        .to('#spHeroImg', { scale: 1, duration: 6, ease: 'expo.out' }, '<-=2');

    /* ── Hero parallax on scroll ── */
    gsap.to('.sp-hero-left', {
        yPercent: 15, ease: 'none',
        scrollTrigger: { trigger: '.sp-hero', start: 'top top', end: 'bottom top', scrub: 1.5 }
    });

    gsap.to('.sp-hero-right', {
        yPercent: 8, ease: 'none',
        scrollTrigger: { trigger: '.sp-hero', start: 'top top', end: 'bottom top', scrub: 2 }
    });

    /* ── Philosophy Section ── */
    gsap.to('.sp-philosophy-heading', {
        scrollTrigger: { trigger: '.sp-philosophy', start: 'top 80%' },
        y: 0, opacity: 1, duration: 1.8, ease: 'expo.out'
    });
    
    gsap.to('.sp-philosophy-body', {
        scrollTrigger: { trigger: '.sp-philosophy', start: 'top 78%' },
        y: 0, opacity: 1, duration: 1.6, ease: 'expo.out', delay: 0.25
    });

    /* ── Modular Services Showcase ── */
    gsap.to('.sp-showcase-title', {
        scrollTrigger: { trigger: '.sp-showcase', start: 'top 82%' },
        y: '0%', rotationZ: 0, duration: 1.8, stagger: 0.18, ease: 'expo.out'
    });

    gsap.utils.toArray('.sp-card').forEach((card, i) => {
        gsap.to(card, {
            scrollTrigger: { trigger: card, start: 'top 88%' },
            y: 0, opacity: 1, duration: 1.6, ease: 'expo.out', delay: (i % 2) * 0.12
        });
    });

    /* ── 3D card tilt ── */
    document.querySelectorAll('.sp-card').forEach(card => {
        card.addEventListener('mousemove', e => {
            const r = card.getBoundingClientRect();
            const x = e.clientX - r.left, y = e.clientY - r.top;
            const rX = ((y - r.height/2) / r.height) * -4;
            const rY = ((x - r.width/2)  / r.width)  *  4;
            gsap.to(card, { rotationX: rX, rotationY: rY, transformPerspective: 1200, duration: 0.8, ease: 'power2.out' });
        });
        card.addEventListener('mouseleave', () => {
            gsap.to(card, { rotationX: 0, rotationY: 0, duration: 1.5, ease: 'power3.out' });
        });
    });

    /* ── Process Section ── */
    gsap.to('.sp-process-title', {
        scrollTrigger: { trigger: '.sp-process', start: 'top 82%' },
        y: 0, opacity: 1, duration: 1.8, ease: 'expo.out'
    });

    gsap.utils.toArray('.sp-process-item').forEach((item, i) => {
        gsap.to(item, {
            scrollTrigger: { trigger: item, start: 'top 88%' },
            y: 0, opacity: 1, duration: 1.4, ease: 'expo.out', delay: i * 0.12
        });
    });

    /* ── Interactive Grid ── */
    gsap.utils.toArray('.sp-grid-panel').forEach((panel, i) => {
        gsap.to(panel, {
            scrollTrigger: { trigger: panel, start: 'top 85%' },
            y: 0, opacity: 1, duration: 1.6, ease: 'expo.out'
        });
    });

    /* ── Magnetic buttons ── */
    document.querySelectorAll('.sp-cta-btn, .sp-cta-link').forEach(el => {
        el.addEventListener('mousemove', e => {
            const r = el.getBoundingClientRect();
            const x = e.clientX - r.left - r.width/2;
            const y = e.clientY - r.top  - r.height/2;
            gsap.to(el, { x: x * 0.4, y: y * 0.4, duration: 0.6, ease: 'power3.out' });
        });
        el.addEventListener('mouseleave', () => {
            gsap.to(el, { x: 0, y: 0, duration: 1.2, ease: 'elastic.out(1, 0.3)' });
        });
    });

    /* ── Final CTA ── */
    gsap.to('.sp-cta-line-inner', {
        scrollTrigger: { trigger: '.sp-cta-section', start: 'top 82%' },
        y: '0%', rotationZ: 0, duration: 1.8, stagger: 0.18, ease: 'expo.out'
    });

    gsap.to('.sp-cta-sub', {
        scrollTrigger: { trigger: '.sp-cta-section', start: 'top 80%' },
        y: 0, opacity: 0.75, duration: 1.4, ease: 'expo.out', delay: 0.3
    });

    gsap.to('.sp-cta-btn', {
        scrollTrigger: { trigger: '.sp-cta-section', start: 'top 78%' },
        y: 0, opacity: 1, duration: 1.2, ease: 'expo.out', delay: 0.5
    });

    /* ── Navbar scroll behaviour ── */
    // Removed: handled by global.js


});
