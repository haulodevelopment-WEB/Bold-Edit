/**
 * smooth-scroll.js
 * Lenis ultra-smooth scrolling — initialised once DOM is ready.
 * Driven exclusively by GSAP ticker to avoid dual RAF loops.
 */
document.addEventListener('DOMContentLoaded', () => {
    if (typeof Lenis === 'undefined' || typeof gsap === 'undefined') {
        console.warn('smooth-scroll.js: Lenis or GSAP not loaded, skipping smooth scroll.');
        return;
    }

    window.lenis = new Lenis({
        duration: 1.8,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -12 * t)),
        smoothTouch: false,
        touchMultiplier: 2,
    });

    // Drive Lenis with GSAP ticker only — no native requestAnimationFrame loop
    gsap.ticker.add((time) => { window.lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);

    // ── Hero Left Arrow: Lenis smooth scroll to next section ──
    const heroScrollBtn = document.getElementById('heroScrollNextBtn');
    if (heroScrollBtn) {
        heroScrollBtn.addEventListener('click', () => {
            const target = document.getElementById('about');
            if (target && window.lenis) {
                window.lenis.scrollTo(target, {
                    offset: 0,
                    duration: 1.6,
                    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
                });
            } else if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
});
