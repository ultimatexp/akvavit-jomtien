/* ═══════════════════════════════════════════════════
   AKVAVIT GRILL & BAR — Interactive Script
   Micro-interactions · Parallax · Smooth Scroll
   ═══════════════════════════════════════════════════ */

(function () {
    'use strict';

    // ── DOM Ready ──
    document.addEventListener('DOMContentLoaded', init);

    function init() {
        initHeader();
        initHamburger();
        initRevealAnimations();
        initParallax();
        initCountUp();
        initStickyCtA();
        initSmoothScroll();
        initReservationForm();
    }

    /* ══════════════════════════════════════
       STICKY HEADER
       ══════════════════════════════════════ */
    function initHeader() {
        const header = document.getElementById('main-header');
        let lastScroll = 0;

        function onScroll() {
            const currentScroll = window.pageYOffset;
            
            if (currentScroll > 80) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
            
            lastScroll = currentScroll;
        }

        window.addEventListener('scroll', throttle(onScroll, 50), { passive: true });
        onScroll(); // Initial check
    }

    /* ══════════════════════════════════════
       HAMBURGER MENU
       ══════════════════════════════════════ */
    function initHamburger() {
        const hamburger = document.getElementById('hamburger');
        const mobileMenu = document.getElementById('mobile-menu');

        if (!hamburger || !mobileMenu) return;

        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
        });

        // Close on link click
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                mobileMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    /* ══════════════════════════════════════
       REVEAL ANIMATIONS (Intersection Observer)
       ══════════════════════════════════════ */
    function initRevealAnimations() {
        const reveals = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
        
        if (!reveals.length) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Add a small extra delay based on the element's --delay custom property
                    const delay = getComputedStyle(entry.target).getPropertyValue('--delay');
                    const ms = delay ? parseFloat(delay) * 1000 : 0;
                    
                    setTimeout(() => {
                        entry.target.classList.add('revealed');
                    }, ms);
                    
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -60px 0px'
        });

        reveals.forEach(el => observer.observe(el));
    }

    /* ══════════════════════════════════════
       PARALLAX SCROLLING
       ══════════════════════════════════════ */
    function initParallax() {
        const parallaxElements = document.querySelectorAll('[data-parallax]');
        const parallaxBgs = document.querySelectorAll('.parallax-bg');
        
        if (!parallaxElements.length && !parallaxBgs.length) return;

        function onScroll() {
            const scrollY = window.pageYOffset;

            // Hero parallax
            parallaxElements.forEach(el => {
                const speed = parseFloat(el.dataset.parallax) || 0.3;
                const rect = el.closest('section')?.getBoundingClientRect();
                if (rect && rect.bottom > 0 && rect.top < window.innerHeight) {
                    el.style.transform = `translateY(${scrollY * speed}px)`;
                }
            });

            // Background parallax
            parallaxBgs.forEach(bg => {
                const section = bg.closest('section');
                if (!section) return;
                const rect = section.getBoundingClientRect();
                if (rect.bottom > 0 && rect.top < window.innerHeight) {
                    const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
                    const translate = (progress - 0.5) * 60;
                    bg.style.transform = `translateY(${translate}px)`;
                }
            });
        }

        window.addEventListener('scroll', throttle(onScroll, 16), { passive: true });
    }

    /* ══════════════════════════════════════
       COUNT-UP ANIMATION
       ══════════════════════════════════════ */
    function initCountUp() {
        const counters = document.querySelectorAll('[data-count]');
        if (!counters.length) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(el => observer.observe(el));
    }

    function animateCounter(el) {
        const target = parseInt(el.dataset.count, 10);
        const duration = 2000;
        const start = performance.now();

        function update(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            
            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(eased * target);
            
            el.textContent = current;
            
            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }

        requestAnimationFrame(update);
    }

    /* ══════════════════════════════════════
       STICKY CTA BUTTON
       ══════════════════════════════════════ */
    function initStickyCtA() {
        const cta = document.getElementById('sticky-cta');
        if (!cta) return;

        function onScroll() {
            if (window.pageYOffset > window.innerHeight * 0.8) {
                cta.classList.add('visible');
            } else {
                cta.classList.remove('visible');
            }
        }

        window.addEventListener('scroll', throttle(onScroll, 100), { passive: true });
    }

    /* ══════════════════════════════════════
       SMOOTH SCROLL
       ══════════════════════════════════════ */
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(link => {
            link.addEventListener('click', function (e) {
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const target = document.querySelector(targetId);
                if (!target) return;
                
                e.preventDefault();
                
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top + window.pageYOffset;
                const offsetPosition = elementPosition - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            });
        });
    }

    /* ══════════════════════════════════════
       RESERVATION FORM
       ══════════════════════════════════════ */
    function initReservationForm() {
        const form = document.getElementById('reservation-form');
        if (!form) return;

        // Set min date to today
        const dateInput = document.getElementById('res-date');
        if (dateInput) {
            const today = new Date().toISOString().split('T')[0];
            dateInput.setAttribute('min', today);
        }

        form.addEventListener('submit', function (e) {
            e.preventDefault();

            const name = document.getElementById('res-name').value;
            const email = document.getElementById('res-email').value;
            const phone = document.getElementById('res-phone').value;
            const date = document.getElementById('res-date').value;
            const time = document.getElementById('res-time').value;
            const guests = document.getElementById('res-guests').value;
            const notes = document.getElementById('res-notes').value;

            // Build mailto or WhatsApp link
            const subject = encodeURIComponent(`Table Reservation — ${name}`);
            const body = encodeURIComponent(
                `Reservation Request\n` +
                `────────────────\n` +
                `Name: ${name}\n` +
                `Email: ${email}\n` +
                `Phone: ${phone}\n` +
                `Date: ${date}\n` +
                `Time: ${time}\n` +
                `Guests: ${guests}\n` +
                `Special Requests: ${notes || 'None'}\n`
            );

            const mailtoLink = `mailto:pelle@akvavitjomtien.com?subject=${subject}&body=${body}`;
            
            // Show confirmation
            const btn = form.querySelector('button[type="submit"]');
            const originalText = btn.textContent;
            btn.textContent = '✓ Reservation Sent!';
            btn.style.background = '#84A98C';
            btn.disabled = true;

            // Open email client
            window.location.href = mailtoLink;
            
            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.background = '';
                btn.disabled = false;
                form.reset();
            }, 3000);
        });

        // Input focus micro-interactions
        form.querySelectorAll('input, select, textarea').forEach(input => {
            input.addEventListener('focus', function () {
                this.closest('.form-group')?.classList.add('focused');
            });
            input.addEventListener('blur', function () {
                this.closest('.form-group')?.classList.remove('focused');
            });
        });
    }

    /* ══════════════════════════════════════
       UTILITY: Throttle
       ══════════════════════════════════════ */
    function throttle(fn, delay) {
        let lastCall = 0;
        return function (...args) {
            const now = Date.now();
            if (now - lastCall < delay) return;
            lastCall = now;
            fn.apply(this, args);
        };
    }

})();
