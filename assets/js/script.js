/* ==========================================
   FLOWWEBOPS - INTERACTIVE LOGIC & ANIMATIONS
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
    // Theme Toggle Initialization
    const themeToggleBtn = document.getElementById('themeToggle');
    const themeIcon = themeToggleBtn.querySelector('i');
    
    // Check local storage or system preference
    const savedTheme = localStorage.getItem('theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    setTheme(savedTheme);

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
    });

    function setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        if (theme === 'dark') {
            themeIcon.className = 'fas fa-sun';
        } else {
            themeIcon.className = 'fas fa-moon';
        }
    }

    // Sticky Header Scroll Event
    const header = document.querySelector('.main-header');
    const scrollTopBtn = document.getElementById('scrollTopBtn');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        if (window.scrollY > 400) {
            if (scrollTopBtn) scrollTopBtn.style.display = 'flex';
        } else {
            if (scrollTopBtn) scrollTopBtn.style.display = 'none';
        }
    });

    // Scroll to Top Button Action
    if (scrollTopBtn) {
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Mobile Menu Toggle Indicator / Auto-Close
    const navbarCollapse = document.getElementById('navbarNav');
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navbarCollapse.classList.contains('show')) {
                const bsCollapse = new bootstrap.Collapse(navbarCollapse);
                bsCollapse.hide();
            }
        });
    });

    // Typing Headline Animation (using basic JS for hero typing effect)
    const typingElement = document.querySelector('.typing-text');
    if (typingElement) {
        const words = ["Web Development", "Custom Software", "Automation Systems", "AI Solutions", "Digital Transformation"];
        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let delay = 150;

        function typeEffect() {
            const currentWord = words[wordIndex];
            if (isDeleting) {
                typingElement.textContent = currentWord.substring(0, charIndex - 1);
                charIndex--;
                delay = 50;
            } else {
                typingElement.textContent = currentWord.substring(0, charIndex + 1);
                charIndex++;
                delay = 150;
            }

            if (!isDeleting && charIndex === currentWord.length) {
                isDeleting = true;
                delay = 1500; // Hold at full word
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                delay = 500; // Pause before starting next word
            }

            setTimeout(typeEffect, delay);
        }
        setTimeout(typeEffect, 500);
    }

    // GSAP Hero Entrance Animations
    if (typeof gsap !== 'undefined') {
        gsap.from('.hero-badge', { opacity: 0, y: -20, duration: 1, ease: 'power3.out', delay: 0.2 });
        gsap.from('.hero-title', { opacity: 0, y: 30, duration: 1.2, ease: 'power3.out', delay: 0.4 });
        gsap.from('.hero-subtitle', { opacity: 0, y: 30, duration: 1.2, ease: 'power3.out', delay: 0.6 });
        gsap.from('.hero-buttons', { opacity: 0, y: 30, duration: 1.2, ease: 'power3.out', delay: 0.8 });
        gsap.from('.hero-mockup-wrapper', { opacity: 0, scale: 0.95, duration: 1.5, ease: 'power3.out', delay: 1 });
        gsap.from('.trust-badges-wrapper', { opacity: 0, y: 20, duration: 1.2, ease: 'power3.out', delay: 1.2 });
    }

    // AOS Initialization
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-out-cubic',
            once: true,
            offset: 100
        });
    }

    // Statistics Counter Animation (triggered when visible)
    const statsSection = document.getElementById('statistics');
    if (statsSection) {
        const counters = document.querySelectorAll('.counter-number');
        let activated = false;

        const countUp = () => {
            counters.forEach(counter => {
                const target = +counter.getAttribute('data-target');
                const suffix = counter.getAttribute('data-suffix') || '';
                const increment = target / 50;
                let count = 0;

                const updateCount = () => {
                    if (count < target) {
                        count += increment;
                        counter.textContent = Math.ceil(count) + suffix;
                        setTimeout(updateCount, 25);
                    } else {
                        counter.textContent = target + suffix;
                    }
                };
                updateCount();
            });
        };

        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !activated) {
                countUp();
                activated = true;
            }
        }, { threshold: 0.3 });

        observer.observe(statsSection);
    }

    // Portfolio Filter System
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item-col');

    if (filterButtons.length > 0 && portfolioItems.length > 0) {
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                filterButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                const filterValue = btn.getAttribute('data-filter');

                portfolioItems.forEach(item => {
                    if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                        item.style.display = 'block';
                        // Fade in animation
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'scale(1)';
                        }, 50);
                    } else {
                        item.style.opacity = '0';
                        item.style.transform = 'scale(0.8)';
                        setTimeout(() => {
                            item.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    }

    // Custom Testimonial Slider System (Autoplay + Responsive Drag-like slide)
    const testimonialSlider = document.querySelector('.testimonial-slider-track');
    const testimonialSlides = document.querySelectorAll('.testimonial-slider-slide');
    
    if (testimonialSlider && testimonialSlides.length > 0) {
        let index = 0;
        const totalSlides = testimonialSlides.length;
        
        function getVisibleSlides() {
            if (window.innerWidth >= 992) return 3;
            if (window.innerWidth >= 768) return 2;
            return 1;
        }

        function slideNext() {
            const visible = getVisibleSlides();
            const maxIndex = totalSlides - visible;
            
            if (index < maxIndex) {
                index++;
            } else {
                index = 0;
            }
            
            const slideWidth = testimonialSlides[0].getBoundingClientRect().width;
            testimonialSlider.style.transform = `translateX(-${index * slideWidth}px)`;
        }

        // Auto-play interval
        let autoplayInterval = setInterval(slideNext, 4000);

        // Reset slide position on resize
        window.addEventListener('resize', () => {
            index = 0;
            testimonialSlider.style.transform = `translateX(0px)`;
            clearInterval(autoplayInterval);
            autoplayInterval = setInterval(slideNext, 4000);
        });
    }

    // Contact Form & Lead Generation Validation
    const contactForm = document.getElementById('contactForm');
    const modalSuccess = document.getElementById('successModal');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Perform basic HTML5 validity check
            if (!contactForm.checkValidity()) {
                e.stopPropagation();
                contactForm.classList.add('was-validated');
                return;
            }
            
            // If valid, capture data (for static demonstration purposes)
            const formData = new FormData(contactForm);
            const submission = {
                name: formData.get('name'),
                email: formData.get('email'),
                phone: formData.get('phone'),
                company: formData.get('company') || 'N/A',
                service: formData.get('service'),
                budget: formData.get('budget'),
                description: formData.get('description')
            };

            console.log('Static Lead Captured Successfully:', submission);
            
            // Show Success Modal
            if (modalSuccess) {
                const bsModal = new bootstrap.Modal(modalSuccess);
                bsModal.show();
            }

            // Reset form
            contactForm.reset();
            contactForm.classList.remove('was-validated');
        });
    }

    // Newsletter Form Validation
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = newsletterForm.querySelector('input[type="email"]');
            if (emailInput && emailInput.value) {
                alert(`Thank you for subscribing! We will send our newsletter to ${emailInput.value}.`);
                newsletterForm.reset();
            }
        });
    }
});
