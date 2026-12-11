/**
 * loader.js
 * Cinematic pre-loader with GSAP text reveal + progress bar.
 * Fires initHeroAnimations() after exit — or forceReveal() if anything fails.
 */
(function () {
    const loader  = document.getElementById('pageLoader');
    if (!loader) return; // No loader on this page, skip entirely

    // Hard safety net — always remove loader after 6s no matter what
    const HARD_TIMEOUT = setTimeout(forceReveal, 6000);

    function forceReveal() {
        clearTimeout(HARD_TIMEOUT);
        if (loader) {
            loader.style.opacity    = '0';
            loader.style.visibility = 'hidden';
            loader.style.pointerEvents = 'none';
            loader.classList.add('done');
        }
        document.querySelectorAll('.line-inner').forEach(el => { el.style.transform = 'none'; });
        document.querySelectorAll('.cta-btn, .hero-stats-card, .portfolio-card, .brand-panel, .service-card').forEach(el => {
            el.style.opacity   = '1';
            el.style.transform = 'none';
        });
    }

    document.addEventListener('DOMContentLoaded', () => {
        try {
            if (typeof gsap === 'undefined') {
                setTimeout(forceReveal, 500);
                return;
            }

            gsap.registerPlugin(ScrollTrigger);

            const brand   = document.getElementById('loaderBrand');
            const barFill = document.getElementById('loaderBar');

            // 1 — Reveal brand name
            if (brand) {
                gsap.fromTo(brand,
                    { y: '110%', opacity: 0, scale: 0.95 },
                    { y: '0%',   opacity: 1, scale: 1,   duration: 0.8, ease: 'expo.out' }
                );
            }

            // 2 — Progress bar fill
            if (barFill) {
                setTimeout(() => { barFill.style.width = '100%'; }, 200);
            }

            // 3 — Dismiss loader and run hero entrance
            setTimeout(() => {
                try {
                    const exitTl = gsap.timeline({
                        onComplete: () => {
                            clearTimeout(HARD_TIMEOUT);
                            loader.classList.add('done');

                            if (typeof initHeroAnimations === 'function') {
                                try { initHeroAnimations(); }
                                catch (e) { console.error('initHeroAnimations failed:', e); }
                            }

                            setTimeout(() => {
                                if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.refresh();
                            }, 500);
                        }
                    });

                    if (brand) exitTl.to(brand, { y: '-50%', opacity: 0, duration: 0.8, ease: 'power2.inOut' }, 0);
                    exitTl.to('.loader-tagline',    { opacity: 0, duration: 0.4 }, 0);
                    exitTl.to('.loader-bar-track',  { opacity: 0, duration: 0.4 }, 0);
                    exitTl.to(loader, { yPercent: -100, duration: 0.9, ease: 'expo.inOut' }, 0.1);

                } catch (err) {
                    console.error('Loader exit animation failed:', err);
                    forceReveal();
                }
            }, 1000);

        } catch (err) {
            console.error('Loader script failed:', err);
            forceReveal();
        }
    });
})();
