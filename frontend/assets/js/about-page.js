/**
 * about-page.js — GSAP + Lenis cinematic animation system
 * for the Bold Edit LLP About page.
 */
document.addEventListener('DOMContentLoaded', () => {

    gsap.registerPlugin(ScrollTrigger);



    /* ── Hero Entrance ── */
    const heroTl = gsap.timeline({ delay: 0.3 });

    heroTl
        .to('.ap-hero-heading .ap-line-inner', {
            y: '0%', rotationZ: 0, duration: 1.8, stagger: 0.2, ease: 'expo.out'
        })
        .to('.ap-hero-eyebrow', { y: 0, opacity: 1, duration: 1, ease: 'expo.out' }, '-=1')
        .to('.ap-hero-sub', { opacity: 0.75, y: 0, duration: 1.2, ease: 'expo.out' }, '-=0.8')
        .to('.ap-hero-tag', { opacity: 1, y: 0, duration: 1, ease: 'expo.out' }, '-=0.8')
        .to('.ap-hero-scroll-hint', { opacity: 1, duration: 1, ease: 'expo.out' }, '-=0.6')
        .to('#apHeroImg', { scale: 1, duration: 5, ease: 'power2.out' }, '<-=2');

    /* ── Gentle float on hero img ── */
    gsap.to('#apHeroImg', { y: -18, duration: 6, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 2 });

    /* ── Hero parallax on scroll ── */
    gsap.to('.ap-hero-left', {
        yPercent: 15, ease: 'none',
        scrollTrigger: { trigger: '.ap-hero', start: 'top top', end: 'bottom top', scrub: 1.5 }
    });

    gsap.to('.ap-hero-right', {
        yPercent: 8, ease: 'none',
        scrollTrigger: { trigger: '.ap-hero', start: 'top top', end: 'bottom top', scrub: 2 }
    });

    /* ── Section labels ── */
    gsap.utils.toArray('.ap-section-label').forEach(el => {
        gsap.to(el, {
            scrollTrigger: { trigger: el, start: 'top 88%' },
            y: 0, opacity: 1, duration: 1.2, ease: 'expo.out'
        });
    });

    /* ── Statement Section ── */
    gsap.to('.ap-statement-heading', {
        scrollTrigger: { trigger: '.ap-statement', start: 'top 80%' },
        y: 0, opacity: 1, duration: 1.8, ease: 'expo.out'
    });

    gsap.to('.ap-statement-body', {
        scrollTrigger: { trigger: '.ap-statement', start: 'top 78%' },
        y: 0, opacity: 1, duration: 1.6, ease: 'expo.out', delay: 0.25
    });

    /* ── Modular Grid section ── */
    gsap.to('.ap-grid-title', {
        scrollTrigger: { trigger: '.ap-grid-section', start: 'top 82%' },
        y: '0%', rotationZ: 0, duration: 1.8, stagger: 0.18, ease: 'expo.out'
    });

    gsap.utils.toArray('.ap-card').forEach((card, i) => {
        gsap.to(card, {
            scrollTrigger: { trigger: card, start: 'top 88%' },
            y: 0, opacity: 1, duration: 1.6, ease: 'expo.out', delay: (i % 3) * 0.12
        });
    });

    /* ── 3D card tilt ── */
    document.querySelectorAll('.ap-card').forEach(card => {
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

    /* ── Timeline ── */
    gsap.to('.ap-timeline-title', {
        scrollTrigger: { trigger: '.ap-timeline', start: 'top 80%' },
        y: 0, opacity: 1, duration: 1.8, ease: 'expo.out'
    });

    gsap.utils.toArray('.ap-timeline-item').forEach((item, i) => {
        gsap.to(item, {
            scrollTrigger: { trigger: item, start: 'top 88%' },
            y: 0, opacity: 1, duration: 1.4, ease: 'expo.out', delay: i * 0.08
        });
    });

    /* ── Vision Section ── */
    gsap.to('.ap-vision-img-wrap', {
        scrollTrigger: { trigger: '.ap-vision', start: 'top 82%' },
        x: 0, opacity: 1, duration: 1.8, ease: 'expo.out'
    });

    gsap.to('.ap-vision-text', {
        scrollTrigger: { trigger: '.ap-vision', start: 'top 80%' },
        x: 0, opacity: 1, duration: 1.8, ease: 'expo.out', delay: 0.2
    });

    gsap.to('.ap-vision-img', {
        yPercent: 12, ease: 'none',
        scrollTrigger: { trigger: '.ap-vision-img-wrap', start: 'top bottom', end: 'bottom top', scrub: true }
    });

    /* ── Process Section ── */
    gsap.to('.ap-process-title', {
        scrollTrigger: { trigger: '.ap-process', start: 'top 82%' },
        y: 0, opacity: 1, duration: 1.8, ease: 'expo.out'
    });

    gsap.to('.ap-process-desc', {
        scrollTrigger: { trigger: '.ap-process', start: 'top 80%' },
        y: 0, opacity: 0.75, duration: 1.6, ease: 'expo.out', delay: 0.2
    });

    gsap.utils.toArray('.ap-step').forEach((step, i) => {
        gsap.to(step, {
            scrollTrigger: { trigger: step, start: 'top 88%' },
            y: 0, opacity: 1, duration: 1.4, ease: 'expo.out', delay: i * 0.12
        });
    });

    /* ── Magnetic buttons ── */
    // Removed: handled by global.js

    /* ── Numbers Section ── */
    gsap.to('.ap-numbers-title', {
        scrollTrigger: { trigger: '.ap-numbers', start: 'top 82%' },
        y: 0, opacity: 1, duration: 1.8, ease: 'expo.out'
    });

    gsap.utils.toArray('.ap-stat').forEach((stat, i) => {
        gsap.to(stat, {
            scrollTrigger: { trigger: stat, start: 'top 88%' },
            y: 0, opacity: 1, duration: 1.4, ease: 'expo.out', delay: i * 0.1
        });
    });

    /* Animated counters */
    document.querySelectorAll('.ap-stat-count').forEach(el => {
        const target = parseInt(el.getAttribute('data-target'));
        const obj = { val: 0 };
        gsap.to(obj, {
            scrollTrigger: { trigger: el, start: 'top 85%' },
            val: target, duration: 2.5, ease: 'expo.out',
            onUpdate() { el.textContent = Math.floor(obj.val).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
        });
    });

    /* ── Final CTA ── */
    gsap.to('.ap-cta-line-inner', {
        scrollTrigger: { trigger: '.ap-cta-section', start: 'top 82%' },
        y: '0%', rotationZ: 0, duration: 1.8, stagger: 0.18, ease: 'expo.out'
    });

    gsap.to('.ap-cta-sub', {
        scrollTrigger: { trigger: '.ap-cta-section', start: 'top 80%' },
        y: 0, opacity: 0.75, duration: 1.4, ease: 'expo.out', delay: 0.3
    });

    gsap.to('.ap-cta-btn', {
        scrollTrigger: { trigger: '.ap-cta-section', start: 'top 78%' },
        y: 0, opacity: 1, duration: 1.2, ease: 'expo.out', delay: 0.5
    });

    /* ── Navbar scroll behaviour ── */
    // Removed: handled by global.js


});
