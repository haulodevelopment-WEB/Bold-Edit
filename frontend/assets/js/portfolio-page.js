/**
 * portfolio-page.js — GSAP + Lenis cinematic animation system
 * for the Bold Edit LLP Portfolio page.
 */
document.addEventListener('DOMContentLoaded', () => {

    gsap.registerPlugin(ScrollTrigger);



    /* ── Global Fade Up (Shared with Home) ── */
    const fadeUps = document.querySelectorAll('.hr-fade-up');
    fadeUps.forEach(elem => {
        gsap.fromTo(elem, 
            { opacity: 0, y: 50 },
            { 
                opacity: 1, 
                y: 0, 
                duration: 1.2, 
                ease: "expo.out",
                scrollTrigger: {
                    trigger: elem,
                    start: "top 88%",
                }
            }
        );
    });

    /* ── Portfolio Hero Entrance (New Industrial Grid) ── */
    gsap.from('.industrial-catalog-section', {
        opacity: 0,
        duration: 2,
        ease: 'power2.out'
    });

    /* ── Intro Entrance ── */
    gsap.to('.pp-intro-label', {
        scrollTrigger: { trigger: '.pp-intro', start: 'top 85%' },
        opacity: 1, y: 0, duration: 1.2, ease: 'expo.out'
    });
    gsap.to('.pp-intro-text', {
        scrollTrigger: { trigger: '.pp-intro', start: 'top 82%' },
        opacity: 1, y: 0, duration: 1.4, ease: 'expo.out', delay: 0.2
    });

    /* ── Category Pills ── */
    gsap.to('.pp-cat-pill', {
        scrollTrigger: { trigger: '.pp-categories', start: 'top 85%' },
        y: 0, opacity: 1, duration: 1.2, stagger: 0.08, ease: 'expo.out'
    });

    /* ── Featured Projects Parallax ── */
    gsap.utils.toArray('.pp-feat-card').forEach((card, i) => {
        gsap.to(card, {
            scrollTrigger: { trigger: card, start: 'top 85%' },
            y: 0, opacity: 1, duration: 1.6, ease: 'expo.out'
        });

        const img = card.querySelector('.pp-feat-img');
        if (img) {
            gsap.to(img, {
                yPercent: 15, ease: 'none',
                scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: true }
            });
        }
    });

    /* ── Modular Gallery ── */
    gsap.utils.toArray('.pp-card').forEach((card, i) => {
        gsap.to(card, {
            scrollTrigger: { trigger: card, start: 'top 88%' },
            y: 0, opacity: 1, duration: 1.6, ease: 'expo.out', delay: (i % 3) * 0.12
        });
    });




});
