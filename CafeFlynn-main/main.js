document.addEventListener('DOMContentLoaded', () => {
    // Update Year
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // Global Page Reveal
    document.body.classList.add('page-reveal');

    // Enhanced Reveal Animations using Intersection Observer
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-stagger');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                // Handle staggered children if it's a grid/list container
                const staggeredItems = entry.target.querySelectorAll('.stagger-item');
                if (staggeredItems.length > 0) {
                    staggeredItems.forEach((item, index) => {
                        setTimeout(() => {
                            item.classList.add('active');
                        }, index * 100);
                    });
                }

                // Handle Trust Ribbon Count-up
                if (entry.target.classList.contains('trust-ribbon-premium')) {
                    const countTargets = entry.target.querySelectorAll('.count-target');
                    countTargets.forEach(target => {
                        const endValue = parseFloat(target.getAttribute('data-target'));
                        animateValue(target, 0, endValue, 1500);
                    });
                }
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -80px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // Tab Switching for Premium Menu
    const menuTabBtns = document.querySelectorAll('.menu-tab-btn');
    const menuPanes = document.querySelectorAll('.menu-pane');

    menuTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.getAttribute('data-target');

            // Update buttons
            menuTabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Update panes with a small fade delay handled by CSS
            menuPanes.forEach(pane => {
                pane.classList.remove('active');
                if (pane.id === target) {
                    pane.classList.add('active');
                }
            });
        });
    });

    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle-premium');
    const navLinks = document.querySelector('.nav-links-premium');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.parentElement.classList.toggle('active'); // Target center zone on mobile
            menuToggle.classList.toggle('open');
        });

        // Close menu on link click
        navLinks.parentElement.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.parentElement.classList.remove('active');
                menuToggle.classList.remove('open');
            });
        });
    }

    // Scroll & Parallax Effects
    const header = document.querySelector('.header-premium');
    const heroContent = document.querySelector('.hero-content-editorial');
    const imgMain = document.querySelector('.img-main');
    const imgAccent = document.querySelector('.img-accent');

    window.addEventListener('scroll', () => {
        const scrollValue = window.scrollY;
        
        // Header styling
        if (scrollValue > 50) {
            header?.classList.add('scrolled');
        } else {
            header?.classList.remove('scrolled');
        }

        // Hero Parallax (Subtle)
        if (heroContent) {
            heroContent.style.transform = `translateY(${scrollValue * 0.15}px)`;
            heroContent.style.opacity = `${1 - scrollValue / 600}`;
        }

        // Layered Images Parallax
        if (imgMain && imgAccent) {
            const offset = imgMain.parentElement.getBoundingClientRect().top;
            if (offset < window.innerHeight && offset > -window.innerHeight) {
                imgMain.style.transform = `translateY(${offset * 0.05}px)`;
                imgAccent.style.transform = `translateY(${offset * -0.08}px) scale(1.1)`;
            }
        }
    });

    // Mouse Follow (Optional subtle tilt for premium cards)
    const cards = document.querySelectorAll('.menu-group');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const { left, top, width, height } = card.getBoundingClientRect();
            const x = (e.clientX - left) / width - 0.5;
            const y = (e.clientY - top) / height - 0.5;
            card.style.transform = `perspective(1000px) rotateY(${x * 2}deg) rotateX(${y * -2}deg)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'none';
        });
    });

    // Numeric Count-up Animation
    function animateValue(obj, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            
            // Easing function (outQuart)
            const easeProgress = 1 - Math.pow(1 - progress, 4);
            const current = easeProgress * (end - start) + start;
            
            // Format based on decimal precision
            if (end % 1 !== 0) {
                obj.innerHTML = current.toFixed(1);
            } else {
                obj.innerHTML = Math.floor(current);
            }

            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }
});
