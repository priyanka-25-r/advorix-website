/* ==========================================================================
   ADVORIX TECHNOLOGIES - INTERACTIVE JAVASCRIPT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* --- 1. Header Scroll States & Scroll Spy --- */
    const header = document.getElementById('header');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', () => {
        // Sticky Header Effect
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Active Link Spy
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });

    /* --- 2. Mobile Navigation Menu Toggle --- */
    const hamburgerMenu = document.getElementById('hamburger-menu');
    const navMenu = document.getElementById('nav-menu');
    const mobileLinks = document.querySelectorAll('.nav-link');

    const toggleMenu = () => {
        hamburgerMenu.classList.toggle('open');
        navMenu.classList.toggle('open');
        document.body.classList.toggle('no-scroll');
    };

    hamburgerMenu.addEventListener('click', toggleMenu);

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('open')) {
                toggleMenu();
            }
        });
    });

    /* --- 3. Stat Counter Animation --- */
    const statsNumbers = document.querySelectorAll('.stat-number');
    const speed = 100; // lower is faster

    const startCounter = (element) => {
        const target = parseInt(element.getAttribute('data-target'));
        let count = 0;
        const increment = target / speed;

        const updateCount = () => {
            count += increment;
            if (count < target) {
                element.innerText = Math.ceil(count);
                setTimeout(updateCount, 15);
            } else {
                element.innerText = target + (target === 99 ? '%' : '+');
            }
        };
        updateCount();
    };

    // Intersection Observer to trigger counter when stats are in viewport
    const statsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                startCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    statsNumbers.forEach(num => statsObserver.observe(num));

    /* --- 4. Tech Stack Category Filter --- */
    const tabButtons = document.querySelectorAll('.tab-btn');
    const techItems = document.querySelectorAll('.tech-item');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active state on tab buttons
            tabButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filter = button.getAttribute('data-filter');

            techItems.forEach(item => {
                const category = item.getAttribute('data-category');
                
                // Animated Fade In/Out
                if (filter === 'all' || category === filter) {
                    item.style.display = 'flex';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'translateY(15px)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    /* --- 5. Project Showcase Slider --- */
    const projectSlider = document.getElementById('project-slider');
    const projectCards = document.querySelectorAll('.project-card');
    const prevBtn = document.getElementById('project-prev');
    const nextBtn = document.getElementById('project-next');
    const dots = document.querySelectorAll('.dot');
    let currentProjectIndex = 0;

    const updateSlider = (index) => {
        // Handle boundary loop
        if (index < 0) {
            currentProjectIndex = projectCards.length - 1;
        } else if (index >= projectCards.length) {
            currentProjectIndex = 0;
        } else {
            currentProjectIndex = index;
        }

        // Slide transform
        const offset = -currentProjectIndex * 100;
        projectSlider.style.transform = `translateX(${offset}%)`;

        // Update active class for smooth scale effect
        projectCards.forEach((card, idx) => {
            if (idx === currentProjectIndex) {
                card.classList.add('active');
            } else {
                card.classList.remove('active');
            }
        });

        // Update active dot
        dots.forEach((dot, idx) => {
            if (idx === currentProjectIndex) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    };

    prevBtn.addEventListener('click', () => updateSlider(currentProjectIndex - 1));
    nextBtn.addEventListener('click', () => updateSlider(currentProjectIndex + 1));

    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            const idx = parseInt(dot.getAttribute('data-index'));
            updateSlider(idx);
        });
    });

    /* --- 6. Testimonials Text Slider --- */
    const testimonialSlides = document.querySelectorAll('.testimonial-slide');
    const testPrev = document.getElementById('test-prev');
    const testNext = document.getElementById('test-next');
    let currentTestimonialIndex = 0;

    const showTestimonial = (index) => {
        testimonialSlides[currentTestimonialIndex].classList.remove('active');
        
        if (index < 0) {
            currentTestimonialIndex = testimonialSlides.length - 1;
        } else if (index >= testimonialSlides.length) {
            currentTestimonialIndex = 0;
        } else {
            currentTestimonialIndex = index;
        }
        
        testimonialSlides[currentTestimonialIndex].classList.add('active');
    };

    testPrev.addEventListener('click', () => showTestimonial(currentTestimonialIndex - 1));
    testNext.addEventListener('click', () => showTestimonial(currentTestimonialIndex + 1));

    // Auto-advance testimonials every 6 seconds
    let testimonialTimer = setInterval(() => {
        showTestimonial(currentTestimonialIndex + 1);
    }, 6000);

    const resetTestimonialTimer = () => {
        clearInterval(testimonialTimer);
        testimonialTimer = setInterval(() => {
            showTestimonial(currentTestimonialIndex + 1);
        }, 6000);
    };

    testPrev.addEventListener('click', resetTestimonialTimer);
    testNext.addEventListener('click', resetTestimonialTimer);

    /* --- 7. Contact Form Handling & Validation --- */
    const contactForm = document.getElementById('advorix-contact-form');
    const formSuccessOverlay = document.getElementById('form-success');
    const btnSuccessReset = document.getElementById('btn-success-reset');
    const submitBtn = document.getElementById('btn-submit');
    const spinner = submitBtn.querySelector('.spinner');
    const btnText = submitBtn.querySelector('.btn-text');

    const validateField = (input) => {
        const formGroup = input.parentElement;
        let isValid = true;

        if (input.required) {
            if (input.value.trim() === '') {
                isValid = false;
            }
        }

        if (isValid && input.type === 'email') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(input.value.trim())) {
                isValid = false;
            }
        }

        if (isValid) {
            formGroup.classList.remove('invalid');
        } else {
            formGroup.classList.add('invalid');
        }

        return isValid;
    };

    // Real-time validation on input/blur
    const formInputs = contactForm.querySelectorAll('input, select, textarea');
    formInputs.forEach(input => {
        input.addEventListener('blur', () => validateField(input));
        input.addEventListener('input', () => {
            if (input.parentElement.classList.contains('invalid')) {
                validateField(input);
            }
        });
    });

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        let isFormValid = true;
        formInputs.forEach(input => {
            const isFieldValid = validateField(input);
            if (!isFieldValid) {
                isFormValid = false;
            }
        });

        if (isFormValid) {
            // Show loading spinner
            spinner.classList.remove('hidden');
            btnText.textContent = 'Sending...';
            submitBtn.disabled = true;

            // Simulate API request
            setTimeout(() => {
                // Hide spinner and reset button text
                spinner.classList.add('hidden');
                btnText.textContent = 'Send Message';
                submitBtn.disabled = false;

                // Show success view
                formSuccessOverlay.classList.remove('hidden');
                contactForm.reset();
            }, 1500);
        }
    });

    btnSuccessReset.addEventListener('click', () => {
        formSuccessOverlay.classList.add('hidden');
    });

    /* --- 8. Newsletter Form Submit Feedback --- */
    const newsletterForm = document.getElementById('newsletter-form');
    const newsletterSuccess = document.getElementById('newsletter-success');

    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = newsletterForm.querySelector('input');
        
        if (input.value.trim() !== '') {
            newsletterSuccess.classList.remove('hidden');
            input.value = '';
            setTimeout(() => {
                newsletterSuccess.classList.add('hidden');
            }, 4000);
        }
    });
});
