document.addEventListener('DOMContentLoaded', () => {

    /* --- Navbar Scroll Effect --- */
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    /* --- Typing Effect for Hero Section --- */
    const nameElement = document.getElementById('typewriter-name');
    const titleElement = document.getElementById('typewriter-title');

    // Typewriter logic
    const mainText = "Mahi Patel";
    const subTextPart1 = "Creative ";
    const subTextPart2 = "UI/UX Designer";
    const delayBetweenChars = 80; // ms speeds it up slightly

    async function typeWriter(text, element) {
        for (let i = 0; i < text.length; i++) {
            element.innerHTML += text.charAt(i);
            await new Promise(r => setTimeout(r, delayBetweenChars));
        }
    }

    async function startTypingSequence() {
        if (!nameElement || !titleElement) return;

        nameElement.innerHTML = "";
        titleElement.innerHTML = "";

        // Blinking logic
        const startBlink = (el) => {
            el.style.borderRight = "2px solid var(--primary)";
            return setInterval(() => {
                el.style.borderColor = el.style.borderColor === 'transparent' ? 'var(--primary)' : 'transparent';
            }, 500);
        };
        const stopBlink = (el, interval) => {
            clearInterval(interval);
            el.style.borderRight = "none";
        };

        // 1. Type name
        let cursorInterval = startBlink(nameElement);
        await typeWriter(mainText, nameElement);
        stopBlink(nameElement, cursorInterval);

        // Pause
        await new Promise(r => setTimeout(r, 400));

        // 2. Type "Creative "
        cursorInterval = startBlink(titleElement);
        await typeWriter(subTextPart1, titleElement);

        // 3. Add span for inner gradient text and type "UI/UX Designer"
        const span = document.createElement("span");
        span.className = "text-gradient fw-bold";
        titleElement.appendChild(span);
        await typeWriter(subTextPart2, span);

        // 4. Remove cursor entirely when finished
        stopBlink(titleElement, cursorInterval);
    }

    // Run the sequence
    startTypingSequence();

    /* --- Intersection Observer for Scroll Animations --- */
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -15% 0px',
        threshold: 0.1
    };

    const fadeElements = document.querySelectorAll('.fade-up, .fade-left, .fade-right');

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // Optional: Stop observing after it animates once
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    fadeElements.forEach(el => {
        scrollObserver.observe(el);
    });

    /* --- Footer Year Update --- */
    const yearSpan = document.getElementById('year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    /* --- Close mobile nav on link click --- */
    const navLinks = document.querySelectorAll('.nav-item .nav-link');
    const navbarCollapse = document.getElementById('navbarResponsive');
    const bsCollapse = new bootstrap.Collapse(navbarCollapse, { toggle: false });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navbarCollapse.classList.contains('show')) {
                bsCollapse.toggle();
            }
        });
    });

    /* --- Smooth Scrolling (fallback for older browsers if needed) --- */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

});
