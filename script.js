
// ========================================
// NOVA STUDIO - JAVASCRIPT
// ========================================

document.addEventListener("DOMContentLoaded", () => {

    // 1. Mobile navigation

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    const navItems = document.querySelectorAll(".nav-link");

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );

    });

    // Close mobile menu after clicking a link

    navItems.forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("open");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation");

        });

    });

    // Close menu with Escape

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            navLinks.classList.remove("open");

            menuToggle.setAttribute("aria-expanded", "false");

        }

    });

    // 2. Light and dark theme

    const themeToggle = document.getElementById("themeToggle");

    const savedTheme = localStorage.getItem("nova-theme");

    if (savedTheme === "light") {
        document.body.classList.add("light-theme");
    }

    function updateThemeButton() {

        const isLight = document.body.classList.contains("light-theme");

        themeToggle.textContent = isLight ? "☾" : "☀";

        themeToggle.setAttribute(
            "aria-label",
            isLight ? "Switch to dark theme" : "Switch to light theme"
        );

    }

    updateThemeButton();

    themeToggle.addEventListener("click", () => {

        document.body.classList.toggle("light-theme");

        const isLight = document.body.classList.contains("light-theme");

        localStorage.setItem(
            "nova-theme",
            isLight ? "light" : "dark"
        );

        updateThemeButton();

    });

    // 3. Scroll progress and header effects

    const scrollProgress = document.getElementById("scrollProgress");

    const backToTop = document.getElementById("backToTop");

    function handleScroll() {

        const scrollTop = window.scrollY;

        const scrollHeight =
            document.documentElement.scrollHeight - window.innerHeight;

        const progress = scrollHeight > 0
            ? (scrollTop / scrollHeight) * 100
            : 0;

        scrollProgress.style.width = `${progress}%`;

        backToTop.classList.toggle("show", scrollTop > 400);

        updateActiveNavigation();

    }

    window.addEventListener("scroll", handleScroll, {
        passive: true
    });

    handleScroll();

    // 4. Back to top

    backToTop.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

    // 5. Reveal animation

    const revealElements = document.querySelectorAll(".reveal");

    const revealObserver = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12
    });

    revealElements.forEach(element => {

        revealObserver.observe(element);

    });

    // 6. Animated statistics

    const counters = document.querySelectorAll(".counter");

    const counterObserver = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            const counter = entry.target;

            const target = Number(counter.dataset.target);

            const duration = 1500;

            const startTime = performance.now();

            function animateCounter(currentTime) {

                const progress = Math.min(
                    (currentTime - startTime) / duration,
                    1
                );

                const easedProgress = 1 - Math.pow(1 - progress, 3);

                counter.textContent = Math.floor(
                    target * easedProgress
                );

                if (progress < 1) {

                    requestAnimationFrame(animateCounter);

                } else {

                    counter.textContent = target;

                }

            }

            requestAnimationFrame(animateCounter);

            observer.unobserve(counter);

        });

    }, {
        threshold: 0.5
    });

    counters.forEach(counter => {

        counterObserver.observe(counter);

    });

    // 7. Active navigation based on visible section

    const sections = document.querySelectorAll("main section[id]");

    function updateActiveNavigation() {

        let currentSection = "home";

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 160;

            if (window.scrollY >= sectionTop) {

                currentSection = section.id;

            }

        });

        navItems.forEach(link => {

            link.classList.toggle(
                "active",
                link.getAttribute("href") === `#${currentSection}`
            );

        });

    }

    // 8. Dynamic copyright year

    document.getElementById("currentYear").textContent =
        new Date().getFullYear();

    // 9. Contact form

    const contactForm = document.getElementById("contactForm");

    const formNote = document.getElementById("formNote");

    contactForm.addEventListener("submit", event => {

        event.preventDefault();

        if (!contactForm.checkValidity()) {

            contactForm.reportValidity();

            return;

        }

        const name = document.getElementById("name").value.trim();

        const email = document.getElementById("email").value.trim();

        const subject = document.getElementById("subject").value.trim();

        const message = document.getElementById("message").value.trim();

        if (!name || !email || !subject || !message) {

            formNote.textContent = "Please complete all fields.";

            return;

        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            formNote.textContent = "Please enter a valid email address.";

            return;

        }

        const recipient = "hello@example.com";

        const mailSubject = encodeURIComponent(subject);

        const mailBody = encodeURIComponent(
            `Name: ${name}\n` +
            `Email: ${email}\n\n` +
            `Message:\n${message}`
        );

        formNote.textContent =
            "Opening your email application to send the message...";

        window.location.href =
            `mailto:${recipient}?subject=${mailSubject}&body=${mailBody}`;

    });

});
