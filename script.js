document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Navigation Toggle
    const mobileToggle = document.querySelector('.mobile-toggle');
    const header = document.querySelector('.header');
    const navLinks = document.querySelectorAll('.nav-link, .nav-cta');

    mobileToggle.addEventListener('click', () => {
        header.classList.toggle('nav-open');
        document.querySelector('.nav-menu').classList.toggle('active');
    });

    // Close mobile menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            header.classList.remove('nav-open');
            const navMenu = document.querySelector('.nav-menu');
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
            }
        });
    });

    // 2. Sticky Header changing on Scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 3. Scroll Reveal Animations with Intersection Observer
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Unobserve once revealed to keep the end state
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });

    // 4. Form Submission Handling (Simulated)
    const quoteForm = document.getElementById('quoteForm');

    if (quoteForm) {
        quoteForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const btn = quoteForm.querySelector('button[type="submit"]');
            const originalText = btn.textContent;

            // UI feedback while sending
            btn.textContent = "Sending...";
            btn.disabled = true;
            btn.style.opacity = '0.7';

            // Simulate form processing network request
            setTimeout(() => {
                btn.textContent = "Quote Requested!";
                btn.style.backgroundColor = "#10B981"; // Success green
                btn.style.opacity = '1';
                quoteForm.reset();

                // Reset button after 3 seconds
                setTimeout(() => {
                    btn.textContent = originalText;
                    btn.disabled = false;
                    btn.style.backgroundColor = ""; // back to default css
                }, 3000);
            }, 1200);
        });
    }

    // 5. Product Carousel Logic
    const slides = document.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');

    if (slides.length > 0) {
        let currentIndex = 0;
        const totalSlides = slides.length;
        let carouselInterval;

        function updateCarousel() {
            slides.forEach((slide, index) => {
                slide.classList.remove('active', 'prev1', 'prev2', 'next1', 'next2');

                let diff = index - currentIndex;

                // Wrap around math
                if (diff < -2) diff += totalSlides;
                if (diff > 2) diff -= totalSlides;

                if (diff === 0) slide.classList.add('active');
                else if (diff === -1) slide.classList.add('prev1');
                else if (diff === -2) slide.classList.add('prev2');
                else if (diff === 1) slide.classList.add('next1');
                else if (diff === 2) slide.classList.add('next2');
            });

            dots.forEach((dot, index) => {
                dot.classList.toggle('active', index === currentIndex);
            });
        }

        function nextSlide() {
            currentIndex = (currentIndex + 1) % totalSlides;
            updateCarousel();
        }

        function prevSlide() {
            currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
            updateCarousel();
        }

        function startCarousel() {
            carouselInterval = setInterval(nextSlide, 5000);
        }

        function stopCarousel() {
            clearInterval(carouselInterval);
        }

        nextBtn.addEventListener('click', () => {
            nextSlide();
            stopCarousel();
            startCarousel(); // Restart timer
        });

        prevBtn.addEventListener('click', () => {
            prevSlide();
            stopCarousel();
            startCarousel(); // Restart timer
        });

        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                currentIndex = index;
                updateCarousel();
                stopCarousel();
                startCarousel(); // Restart timer
            });
        });

        const carouselContainer = document.querySelector('.carousel-container');
        if (carouselContainer) {
            // Pause auto-rotation on hover
            carouselContainer.addEventListener('mouseenter', stopCarousel);
            carouselContainer.addEventListener('mouseleave', startCarousel);
        }

        // Initialize
        updateCarousel();
        startCarousel();
    }

    // Trigger scroll on load to catch elements already in viewport
    window.dispatchEvent(new Event('scroll'));
});
