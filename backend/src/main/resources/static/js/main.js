/**
 * main.js — Custom cursor + hover interactions.
 * Must load last so all elements exist in the DOM.
 */
(function () {




    /* ── Magnetic Buttons ──────────────────────────── */
    const magneticElements = document.querySelectorAll('.cta-btn, .action-circle, .svc-action-btn, .brand-action-btn, .pf-action, .phil-action-icon, .form-submit-btn, .filter-btn');

    magneticElements.forEach((elem) => {
        elem.addEventListener('mousemove', (e) => {
            const rect = elem.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            gsap.to(elem, {
                x: x * 0.4,
                y: y * 0.4,
                duration: 0.6,
                ease: 'power3.out'
            });
        });

        elem.addEventListener('mouseleave', () => {
            gsap.to(elem, {
                x: 0,
                y: 0,
                duration: 1.2,
                ease: 'elastic.out(1, 0.3)'
            });
        });
    });

    /* ── 3D Cinematic Card Tilt ────────────────────── */
    const cards = document.querySelectorAll('.project-card, .service-card, .brand-panel-inner, .portfolio-card, .contact-info-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * -4; // Max 4 deg tilt
            const rotateY = ((x - centerX) / centerX) * 4;
            
            gsap.to(card, {
                rotationX: rotateX,
                rotationY: rotateY,
                transformPerspective: 1200,
                duration: 0.8,
                ease: 'power2.out'
            });
        });
        
        card.addEventListener('mouseleave', () => {
            gsap.to(card, {
                rotationX: 0,
                rotationY: 0,
                duration: 1.5,
                ease: 'power3.out'
            });
        });
    });
})();
