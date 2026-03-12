/**
 * Riyadh Braille Anthony Ligan Portfolio - Main JavaScript
 * Handles all interactions, animations, and form validation
 */

(function () {
    'use strict';

    // ============================================
    // DOM Elements
    // ============================================
    const preloader = document.getElementById('preloader');
    const header = document.getElementById('header');
    const navMenu = document.getElementById('nav-menu');
    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.querySelectorAll('.nav-link');
    const themeToggle = document.getElementById('theme-toggle');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    const contactForm = document.getElementById('contact-form');
    const backToTop = document.getElementById('back-to-top');
    const yearSpan = document.getElementById('year');

    // ============================================
    // Preloader
    // ============================================
    function initPreloader() {
        window.addEventListener('load', function () {
            setTimeout(function () {
                preloader.classList.add('hidden');
                document.body.classList.remove('preloader-active');
            }, 600);
        });
    }

    // ============================================
    // Theme Toggle (Dark/Light Mode)
    // ============================================
    function initThemeToggle() {
        const savedTheme = localStorage.getItem('theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);

        themeToggle.addEventListener('click', function () {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
        });
    }

    // ============================================
    // Mobile Navigation
    // ============================================
    function initMobileNav() {
        navToggle.addEventListener('click', function () {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });

        navLinks.forEach(function (link) {
            link.addEventListener('click', function () {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // ============================================
    // Sticky Header & Scroll Effects
    // ============================================
    function initScrollEffects() {
        function handleScroll() {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }

            if (window.scrollY > 400) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        }

        window.addEventListener('scroll', handleScroll);
        handleScroll();
    }

    // ============================================
    // Active Nav Link on Scroll
    // ============================================
    function initActiveNav() {
        const sections = document.querySelectorAll('section[id]');

        function highlightNav() {
            const scrollY = window.pageYOffset;

            sections.forEach(function (section) {
                const sectionHeight = section.offsetHeight;
                const sectionTop = section.offsetTop - 150;
                const sectionId = section.getAttribute('id');
                const navLink = document.querySelector('.nav-link[href="#' + sectionId + '"]');

                if (navLink && scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    navLinks.forEach(function (link) {
                        link.classList.remove('active');
                    });
                    navLink.classList.add('active');
                }
            });
        }

        window.addEventListener('scroll', highlightNav);
        highlightNav();
    }

    // ============================================
    // Smooth Scrolling
    // ============================================
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
            anchor.addEventListener('click', function (e) {
                const href = this.getAttribute('href');
                if (href === '#') return;
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    // ============================================
    // Animated Counters
    // ============================================
    function initCounters() {
        const counters = document.querySelectorAll('.stat-number');
        let countersAnimated = false;

        function animateCounters() {
            const heroSection = document.getElementById('hero');
            const heroBottom = heroSection.offsetTop + heroSection.offsetHeight - 200;

            if (window.scrollY > heroBottom && !countersAnimated) {
                countersAnimated = true;
                counters.forEach(function (counter) {
                    const target = parseInt(counter.getAttribute('data-target'), 10);
                    const duration = 2000;
                    const step = target / (duration / 16);
                    let current = 0;

                    const updateCounter = function () {
                        current += step;
                        if (current < target) {
                            counter.textContent = Math.floor(current);
                            requestAnimationFrame(updateCounter);
                        } else {
                            counter.textContent = target;
                        }
                    };

                    updateCounter();
                });
            }
        }

        window.addEventListener('scroll', animateCounters);
    }

    // ============================================
    // Portfolio Filtering
    // ============================================
    function initProjectFilter() {
        filterBtns.forEach(function (btn) {
            btn.addEventListener('click', function () {
                const filter = this.getAttribute('data-filter');

                filterBtns.forEach(function (b) {
                    b.classList.remove('active');
                });
                this.classList.add('active');

                projectCards.forEach(function (card) {
                    const category = card.getAttribute('data-category');
                    const matches = filter === 'all' || category === filter;

                    card.classList.toggle('hidden', !matches);

                    if (matches) {
                        card.style.animation = 'none';
                        card.offsetHeight;
                        card.style.animation = 'fadeInUp 0.5s ease forwards';
                    }
                });
            });
        });
    }

    // ============================================
    // Skill Progress Bar Animation
    // ============================================
    function initSkillBars() {
        const skillItems = document.querySelectorAll('.skill-item');
        const skillBars = document.querySelectorAll('.skill-fill');

        const observerOptions = {
            threshold: 0.5,
            rootMargin: '0px'
        };

        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    const skillItem = entry.target;
                    const skillFill = skillItem.querySelector('.skill-fill');
                    const level = skillFill.getAttribute('data-level');

                    skillItem.classList.add('revealed');
                    skillFill.style.setProperty('--skill-level', level + '%');
                    skillFill.classList.add('animated');
                }
            });
        }, observerOptions);

        skillItems.forEach(function (item) {
            observer.observe(item);
        });
    }

    // ============================================
    // Reveal on Scroll Animation
    // ============================================
    function initRevealAnimation() {
        const revealElements = document.querySelectorAll('.reveal');
        const testimonialCards = document.querySelectorAll('.testimonial-card');

        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                }
            });
        }, observerOptions);

        revealElements.forEach(function (el) {
            observer.observe(el);
        });

        testimonialCards.forEach(function (card) {
            observer.observe(card);
        });
    }

    // ============================================
    // Contact Form Validation
    // ============================================
    function initFormValidation() {
        const form = contactForm;
        const fields = {
            name: document.getElementById('name'),
            email: document.getElementById('email'),
            subject: document.getElementById('subject'),
            message: document.getElementById('message')
        };

        const errors = {
            name: document.getElementById('name-error'),
            email: document.getElementById('email-error'),
            subject: document.getElementById('subject-error'),
            message: document.getElementById('message-error')
        };

        function showError(fieldName, message) {
            const field = fields[fieldName];
            const errorEl = errors[fieldName];
            if (field && errorEl) {
                field.parentElement.classList.add('error');
                errorEl.textContent = message;
            }
        }

        function clearError(fieldName) {
            const field = fields[fieldName];
            const errorEl = errors[fieldName];
            if (field && errorEl) {
                field.parentElement.classList.remove('error');
                errorEl.textContent = '';
            }
        }

        function validateEmail(email) {
            return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        }

        form.addEventListener('submit', function (e) {
            e.preventDefault();

            let isValid = true;

            Object.keys(fields).forEach(function (key) {
                clearError(key);
            });

            if (!fields.name.value.trim()) {
                showError('name', 'Please enter your name');
                isValid = false;
            }

            if (!fields.email.value.trim()) {
                showError('email', 'Please enter your email');
                isValid = false;
            } else if (!validateEmail(fields.email.value)) {
                showError('email', 'Please enter a valid email address');
                isValid = false;
            }

            if (!fields.subject.value.trim()) {
                showError('subject', 'Please enter a subject');
                isValid = false;
            }

            if (!fields.message.value.trim()) {
                showError('message', 'Please enter your message');
                isValid = false;
            } else if (fields.message.value.trim().length < 10) {
                showError('message', 'Message must be at least 10 characters');
                isValid = false;
            }

            if (isValid) {
                const btn = form.querySelector('button[type="submit"]');
                const originalText = btn.innerHTML;
                btn.innerHTML = '<span>Sending...</span><i class="bi bi-hourglass-split"></i>';
                btn.disabled = true;

                setTimeout(function () {
                    btn.innerHTML = '<span>Message Sent!</span><i class="bi bi-check-lg"></i>';
                    form.reset();
                    Object.keys(fields).forEach(function (key) {
                        clearError(key);
                    });

                    setTimeout(function () {
                        btn.innerHTML = originalText;
                        btn.disabled = false;
                    }, 2000);
                }, 1500);
            }
        });

        Object.keys(fields).forEach(function (key) {
            const field = fields[key];
            if (field) {
                field.addEventListener('input', function () {
                    clearError(key);
                });
                field.addEventListener('blur', function () {
                    if (field.value.trim()) {
                        clearError(key);
                    }
                });
            }
        });
    }

    // ============================================
    // Back to Top Button
    // ============================================
    function initBackToTop() {
        backToTop.addEventListener('click', function () {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ============================================
    // Footer Year
    // ============================================
    function initFooterYear() {
        if (yearSpan) {
            yearSpan.textContent = new Date().getFullYear();
        }
    }

    // ============================================
    // Initialize All
    // ============================================
    function init() {
        initPreloader();
        initThemeToggle();
        initMobileNav();
        initScrollEffects();
        initActiveNav();
        initSmoothScroll();
        initCounters();
        initProjectFilter();
        initSkillBars();
        initRevealAnimation();
        initFormValidation();
        initBackToTop();
        initFooterYear();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
