/**
 * animations.js — Module 1 Hero GSAP entrance sequence.
 * Called by loader.js once the loader has dismissed.
 */

function initHeroAnimations() {
    // Keep hero static, no GSAP entrance animation
    
    // Ensure visibility
    gsap.set('.modular-hero-container', { opacity: 1, y: 0 });
    gsap.set('.modular-panel', { opacity: 1, y: 0 });
    gsap.set(['.intersection-btn', '.edge-btn-left'], { opacity: 1, scale: 1 });

    // Initialize About Animations immediately
    initAboutAnimations();
}

function initAboutAnimations() {
    // Static About section - no GSAP entrance reveals
    /*
    gsap.to('#aboutLabel', { ... });
    ...
    */
    
    // Initialize Services Animations
    initServicesAnimations();
}

function initServicesAnimations() {
    if (!document.querySelector('#servicesGrid')) {
        initBrandsAnimations();
        return;
    }

    // 1. Title Block Reveal
    gsap.fromTo('#svcTitle', 
        { y: 40, opacity: 0 },
        {
            scrollTrigger: {
                trigger: '#servicesGrid',
                start: 'top 85%',
            },
            y: 0,
            opacity: 1,
            duration: 1.6,
            ease: 'power3.out'
        }
    );

    // 2. Service Cards Staggered Reveal
    const cards = gsap.utils.toArray('.service-card');
    
    cards.forEach((card, i) => {
        gsap.to(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 90%',
            },
            y: 0,
            opacity: 1,
            duration: 1.4,
            ease: 'power3.out',
            delay: i % 3 * 0.1 
        });
    });

    // 3. Subtle Parallax for the massive title
    gsap.to('#svcTitle', {
        yPercent: 4,
        ease: 'none',
        scrollTrigger: {
            trigger: '#servicesGrid',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
        }
    });

    // Initialize Brands Animations
    initBrandsAnimations();
}

function initBrandsAnimations() {
    if (!document.querySelector('#brandsTitleWrapper')) {
        initPortfolioAnimations();
        return;
    }

    // 1. Massive Title Reveal
    gsap.fromTo('#brandsTitle .line-inner',
        { y: '100%' },
        {
            scrollTrigger: {
                trigger: '#brandsTitleWrapper',
                start: 'top 85%',
            },
            y: '0%',
            duration: 1.4,
            stagger: 0.15,
            ease: 'power4.out'
        }
    );

    // 2. Parallax for title
    gsap.to('#brandsTitle', {
        yPercent: 4,
        ease: 'none',
        scrollTrigger: {
            trigger: '.brands-section',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
        }
    });

    // 3. Brand Panels Reveal
    const panels = gsap.utils.toArray('.brand-panel');
    panels.forEach((panel) => {
        gsap.to(panel, {
            scrollTrigger: {
                trigger: panel,
                start: 'top 90%',
            },
            y: 0,
            opacity: 1,
            duration: 1.6,
            ease: 'power3.out'
        });
        
        // Image subtle scale parallax
        const img = panel.querySelector('.brand-img');
        if(img) {
            gsap.to(img, {
                yPercent: 3,
                ease: 'none',
                scrollTrigger: {
                    trigger: panel,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true
                }
            });
        }
    });

    // Initialize Portfolio Animations
    initPortfolioAnimations();
}

function initPortfolioAnimations() {
    if (!document.querySelector('#pfTitleWrapper')) {
        initPhilosophyAnimations();
        return;
    }

    // 1. Massive Title Reveal
    gsap.fromTo('#pfTitle .line-inner',
        { y: '100%' },
        {
            scrollTrigger: {
                trigger: '#pfTitleWrapper',
                start: 'top 85%',
            },
            y: '0%',
            duration: 1.4,
            stagger: 0.15,
            ease: 'power4.out'
        }
    );

    // 2. Parallax for title
    gsap.to('#pfTitle', {
        yPercent: 4,
        ease: 'none',
        scrollTrigger: {
            trigger: '.portfolio-section',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
        }
    });

    // 3. Filter Buttons Stagger
    gsap.fromTo('.filter-btn',
        { y: 15, opacity: 0 },
        {
            scrollTrigger: {
                trigger: '#pfFilters',
                start: 'top 95%',
            },
            y: 0,
            opacity: 1,
            duration: 1.2,
            stagger: 0.1,
            ease: 'power3.out'
        }
    );

    // 4. Portfolio Cards Reveal
    const pfCards = gsap.utils.toArray('.portfolio-card');
    pfCards.forEach((card) => {
        gsap.fromTo(card,
            { y: 30, opacity: 0 },
            {
                scrollTrigger: {
                    trigger: card,
                    start: 'top 90%',
                },
                y: 0,
                opacity: 1,
                duration: 1.6,
                ease: 'power3.out'
            }
        );
        
        // Image subtle scale parallax
        const img = card.querySelector('.pf-img');
        if(img) {
            gsap.to(img, {
                yPercent: 3,
                ease: 'none',
                scrollTrigger: {
                    trigger: card,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true
                }
            });
        }
    });

    // 5. Filter Logic
    const filterBtns = document.querySelectorAll('.filter-btn');
    const items = document.querySelectorAll('.pf-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            items.forEach(item => {
                const categories = item.getAttribute('data-category');
                
                if (filterValue === 'all' || categories.includes(filterValue)) {
                    gsap.to(item, {
                        scale: 1,
                        opacity: 1,
                        duration: 0.5,
                        display: 'flex',
                        ease: 'power2.out'
                    });
                } else {
                    gsap.to(item, {
                        scale: 0.9,
                        opacity: 0,
                        duration: 0.5,
                        display: 'none',
                        ease: 'power2.in'
                    });
                }
            });
            
            // Refresh ScrollTrigger after layout shift
            setTimeout(() => {
                ScrollTrigger.refresh();
            }, 600);
        });
    });

    // Initialize Philosophy Animations
    initPhilosophyAnimations();
}

function initPhilosophyAnimations() {
    if (!document.querySelector('#philTitleWrapper')) {
        initAchievementsAnimations();
        return;
    }

    // 1. Massive Title Reveal
    gsap.fromTo('#philTitle .line-inner',
        { y: '100%' },
        {
            scrollTrigger: {
                trigger: '#philTitleWrapper',
                start: 'top 85%',
            },
            y: '0%',
            duration: 1.4,
            stagger: 0.15,
            ease: 'power4.out'
        }
    );

    // 2. Parallax for title
    gsap.to('#philTitle', {
        yPercent: 4,
        ease: 'none',
        scrollTrigger: {
            trigger: '.philosophy-section',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
        }
    });

    // 3. Modular Panels Reveal
    const philPanels = gsap.utils.toArray('.phil-item');
    philPanels.forEach((panel) => {
        gsap.fromTo(panel,
            { y: 30, opacity: 0 },
            {
                scrollTrigger: {
                    trigger: panel,
                    start: 'top 90%',
                },
                y: 0,
                opacity: 1,
                duration: 1.2,
                ease: 'power3.out'
            }
        );
        
        // Image subtle scale parallax
        const img = panel.querySelector('.phil-visual img');
        if(img) {
            gsap.to(img, {
                yPercent: 3,
                ease: 'none',
                scrollTrigger: {
                    trigger: panel,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true
                }
            });
        }
    });

    // Initialize Achievements Animations
    initAchievementsAnimations();
}

function initAchievementsAnimations() {
    if (!document.querySelector('#achTitleWrapper')) {
        initContactAnimations();
        return;
    }

    // 1. Massive Title Reveal
    gsap.fromTo('#achTitle .line-inner',
        { y: '100%' },
        {
            scrollTrigger: {
                trigger: '#achTitleWrapper',
                start: 'top 85%',
            },
            y: '0%',
            duration: 1.4,
            stagger: 0.15,
            ease: 'power4.out'
        }
    );

    // 2. Parallax for title
    gsap.to('#achTitle', {
        yPercent: 4,
        ease: 'none',
        scrollTrigger: {
            trigger: '.achievements-section',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
        }
    });

    // 3. Modular Panels Reveal
    const achPanels = gsap.utils.toArray('.ach-item');
    achPanels.forEach((panel) => {
        gsap.fromTo(panel,
            { y: 30, opacity: 0 },
            {
                scrollTrigger: {
                    trigger: panel,
                    start: 'top 90%',
                },
                y: 0,
                opacity: 1,
                duration: 1.6,
                ease: 'power3.out'
            }
        );
    });

    // 4. Number Counters
    const counters = gsap.utils.toArray('.ach-number');
    counters.forEach(counter => {
        // Find the text node (ignoring the + sign which might be in a span)
        const textNodes = Array.from(counter.childNodes).filter(node => node.nodeType === 3 && node.textContent.trim().length > 0);
        if(textNodes.length === 0) return;
        
        const targetText = textNodes[0].textContent.trim().replace(/,/g, '');
        const targetValue = parseInt(targetText);
        if(isNaN(targetValue)) return;
        
        textNodes[0].textContent = "0"; // Reset to 0 initially
        
        let startObj = { val: 0 };
        gsap.to(startObj, {
            scrollTrigger: {
                trigger: counter,
                start: 'top 85%',
            },
            val: targetValue,
            duration: 2.5,
            ease: 'expo.out',
            onUpdate: function() {
                textNodes[0].textContent = Math.floor(startObj.val).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
            }
        });
    });

    // Initialize Contact Animations
    initContactAnimations();
}

function initContactAnimations() {
    if (!document.querySelector('#contactTitleWrapper')) {
        // Just trigger footer if available
        if (document.querySelector('.site-footer')) {
            gsap.fromTo('.site-footer', { opacity: 0 }, { scrollTrigger: { trigger: '.site-footer', start: 'top 95%' }, opacity: 1, duration: 1.4 });
        }
        return;
    }

    // 1. Massive Final CTA Reveal
    gsap.fromTo('#contactTitle .line-inner',
        { y: '100%' },
        {
            scrollTrigger: {
                trigger: '#contactTitleWrapper',
                start: 'top 85%',
            },
            y: '0%',
            duration: 1.4,
            stagger: 0.15,
            ease: 'power4.out'
        }
    );

    // 2. Parallax for title
    gsap.to('#contactTitle', {
        yPercent: 4,
        ease: 'none',
        scrollTrigger: {
            trigger: '.contact-section',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
        }
    });

    // 3. Modular Panels Reveal
    const contactPanels = gsap.utils.toArray('.contact-item');
    contactPanels.forEach((panel, index) => {
        gsap.fromTo(panel,
            { y: 30, opacity: 0 },
            {
                scrollTrigger: {
                    trigger: panel,
                    start: 'top 90%',
                },
                y: 0,
                opacity: 1,
                duration: 1.6,
                ease: 'power3.out',
                delay: index * 0.1
            }
        );
    });

    // 4. Footer reveal
    gsap.fromTo('.site-footer',
        { opacity: 0 },
        {
            scrollTrigger: {
                trigger: '.site-footer',
                start: 'top 95%',
            },
            opacity: 1,
            duration: 1.4,
            ease: 'power2.out'
        }
    );
}
