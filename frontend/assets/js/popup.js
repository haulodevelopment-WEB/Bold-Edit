/* ═══════════════════════════════════════════════════════════
   POPUP.JS — Rolls-Royce Cinematic Project Gateway
   Full-screen curtain reveal · GSAP-powered · Silent Luxury
═══════════════════════════════════════════════════════════ */

(function () {
    'use strict';

    // ─── State ─────────────────────────────────────────────────
    let isOpen = false;
    let tl     = null;

    // ─── DOM Refs ──────────────────────────────────────────────
    const plusBtn   = document.getElementById('heroPopupTrigger')
                   || document.querySelector('.intersection-btn');
    const backdrop  = document.getElementById('projectPopupBackdrop');
    const container = document.getElementById('projectPopupContainer');
    const closeBtn  = document.getElementById('popupCloseBtn');
    const header    = container?.querySelector('.popup-header');
    const gridBody  = container?.querySelector('.popup-grid-body');
    const footer    = container?.querySelector('.popup-footer');
    const cards     = container?.querySelectorAll('.popup-project-card');

    if (!plusBtn || !backdrop || !container) {
        return;
    }

    // ─── Initial GSAP State ─────────────────────────────────────
    // Container is full-screen ivory, hidden off-screen (scale+clip)
    gsap.set(container, { opacity: 0, clipPath: 'inset(0 0 100% 0)' });
    gsap.set(header,    { y: '-100%', opacity: 1 });
    gsap.set(footer,    { y: '100%',  opacity: 1 });

    // Each card has a black curtain overlay (.popup-project-card::before)
    // We achieve the curtain via the card itself sliding from below
    gsap.set(cards, { y: 60, opacity: 0 });

    // ─── OPEN ───────────────────────────────────────────────────
    function openPopup() {
        if (isOpen) return;
        isOpen = true;
        if (tl) tl.kill();

        // Activate layers
        backdrop.classList.add('active');
        container.classList.add('active');
        document.body.classList.add('popup-open');

        // Subtle plus icon rotation
        gsap.to(plusBtn, {
            rotation: 45,
            duration: 1.0,
            ease: 'power3.inOut'
        });

        tl = gsap.timeline({ defaults: { ease: 'expo.out' } });

        // 1. Backdrop fade — slow, cinematic
        tl.to(backdrop, {
            opacity: 1,
            duration: 0.8,
            ease: 'power2.out'
        }, 0);

        // 2. Full-screen ivory container wipes UP from bottom
        tl.to(container, {
            opacity: 1,
            clipPath: 'inset(0 0 0% 0)',
            duration: 1.3,
            ease: 'expo.inOut'
        }, 0.05);

        // 3. Top bar slides DOWN into view
        tl.to(header, {
            opacity: 1,
            y: '0%',
            duration: 1.0,
            ease: 'expo.out'
        }, 0.6);

        // 4. Bottom bar slides UP into view
        tl.to(footer, {
            opacity: 1,
            y: '0%',
            duration: 1.0,
            ease: 'expo.out'
        }, 0.6);

        // 5. Cards emerge with slow staggered luxury reveal
        tl.to(cards, {
            opacity: 1,
            y: 0,
            duration: 1.4,
            stagger: 0.25,
            ease: 'expo.out'
        }, 0.8);
    }

    // ─── CLOSE ──────────────────────────────────────────────────
    function closePopup() {
        if (!isOpen) return;
        isOpen = false;
        if (tl) tl.kill();

        gsap.to(plusBtn, {
            rotation: 0,
            duration: 0.8,
            ease: 'power3.inOut'
        });

        tl = gsap.timeline({
            defaults: { ease: 'power3.in' },
            onComplete: () => {
                backdrop.classList.remove('active');
                container.classList.remove('active');
                document.body.classList.remove('popup-open');
                // Reset for next open
                gsap.set(container, { opacity: 0, clipPath: 'inset(0 0 100% 0)' });
                gsap.set(header,    { y: '-100%' });
                gsap.set(footer,    { y: '100%'  });
                gsap.set(cards,     { opacity: 0, y: 60 });
            }
        });

        // Reverse: cards first, then bars, then curtain drops
        tl.to(cards, {
            opacity: 0,
            y: 30,
            duration: 0.5,
            stagger: { each: 0.1, from: 'end' }
        }, 0);

        tl.to([header, footer], {
            opacity: 0,
            duration: 0.4
        }, 0.15);

        // Container wipes DOWN — curtain drops
        tl.to(container, {
            clipPath: 'inset(0 0 100% 0)',
            duration: 0.85,
            ease: 'expo.in'
        }, 0.2);

        tl.to(backdrop, {
            opacity: 0,
            duration: 0.6,
            ease: 'power2.in'
        }, 0.3);
    }

    // ─── Event Listeners ────────────────────────────────────────
    plusBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        openPopup();
    });

    if (closeBtn) {
        closeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            closePopup();
        });
    }

    backdrop.addEventListener('click', closePopup);
    container.addEventListener('click', (e) => e.stopPropagation());

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && isOpen) closePopup();
    });

    // ─── Slider Scroll Navigation & Mouse Drag / Wheel ───────────
    const prevBtn = document.getElementById('popupPrevBtn');
    const nextBtn = document.getElementById('popupNextBtn');

    let isDown = false;
    let startX;
    let scrollLeft;
    let hasMoved = false;

    if (gridBody) {
        // Prev button scroll
        if (prevBtn) {
            prevBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                const firstCard = gridBody.querySelector('.popup-project-card');
                const cardWidth = firstCard ? firstCard.offsetWidth : 400;
                const gap = 24;
                gridBody.scrollBy({ left: -(cardWidth + gap), behavior: 'smooth' });
            });
        }

        // Next button scroll
        if (nextBtn) {
            nextBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                const firstCard = gridBody.querySelector('.popup-project-card');
                const cardWidth = firstCard ? firstCard.offsetWidth : 400;
                const gap = 24;
                gridBody.scrollBy({ left: cardWidth + gap, behavior: 'smooth' });
            });
        }

        // Mousewheel horizontal scroll
        gridBody.addEventListener('wheel', (e) => {
            if (e.deltaY !== 0) {
                e.preventDefault();
                gridBody.scrollLeft += e.deltaY;
            }
        }, { passive: false });

        // Drag-to-scroll interaction
        gridBody.addEventListener('mousedown', (e) => {
            if (e.button !== 0) return; // Only drag on left click
            isDown = true;
            hasMoved = false;
            gridBody.classList.add('grabbing');
            startX = e.pageX - gridBody.offsetLeft;
            scrollLeft = gridBody.scrollLeft;
        });

        gridBody.addEventListener('mouseleave', () => {
            isDown = false;
            gridBody.classList.remove('grabbing');
        });

        gridBody.addEventListener('mouseup', () => {
            isDown = false;
            gridBody.classList.remove('grabbing');
        });

        gridBody.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - gridBody.offsetLeft;
            const walk = (x - startX) * 1.5; // Scroll speed scale
            if (Math.abs(walk) > 5) {
                hasMoved = true;
            }
            gridBody.scrollLeft = scrollLeft - walk;
        });
    }

    // ─── Project card visit links & Prevent Click on Drag ───────
    container.querySelectorAll('.card-visit-btn[data-url]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (hasMoved) {
                e.preventDefault();
            } else {
                window.open(btn.dataset.url, '_blank', 'noopener,noreferrer');
            }
        });
    });

    container.querySelectorAll('.popup-project-card[data-url]').forEach(card => {
        card.addEventListener('click', (e) => {
            if (hasMoved) {
                e.preventDefault();
                e.stopPropagation();
            } else {
                window.open(card.dataset.url, '_blank', 'noopener,noreferrer');
            }
        });
    });

    console.log('[Popup] Rolls-Royce luxury gateway initialised.');
})();
