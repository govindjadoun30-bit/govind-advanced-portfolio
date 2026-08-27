/* =========================================================
   THEME-SWITCHER.JS
   Theme, scroll reveal, navigation and form interaction
========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    const body = document.body;
    const themeBtn = document.getElementById("themeBtn");
    const aboutBtn = document.getElementById("aboutBtn");
    const aboutSection = document.getElementById("about");
    const contactForm = document.getElementById("contactForm");
    const formMessage = document.getElementById("formMessage");
    const navLinks = document.querySelectorAll(".navbar__link");
    const sections = document.querySelectorAll("main section[id]");
    const revealItems = document.querySelectorAll(".reveal");

    /* ---------------- Theme ---------------- */

    const savedTheme = localStorage.getItem("portfolio-theme");

    if (savedTheme === "dark") {
        body.classList.add("dark-mode");
    }

    function updateThemeButton() {
        const dark = body.classList.contains("dark-mode");
        themeBtn.innerHTML = dark
            ? '<span aria-hidden="true">☀</span> Light Mode'
            : '<span aria-hidden="true">◐</span> Dark Mode';
        themeBtn.setAttribute(
            "aria-label",
            dark ? "Switch to light mode" : "Switch to dark mode"
        );
    }

    updateThemeButton();

    themeBtn.addEventListener("click", () => {
        body.classList.toggle("dark-mode");

        localStorage.setItem(
            "portfolio-theme",
            body.classList.contains("dark-mode") ? "dark" : "light"
        );

        updateThemeButton();
    });

    /* ---------------- Scroll reveal ---------------- */

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            (entries, currentObserver) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        currentObserver.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.14,
                rootMargin: "0px 0px -35px 0px"
            }
        );

        revealItems.forEach((item) => observer.observe(item));
    } else {
        revealItems.forEach((item) => item.classList.add("is-visible"));
    }

    /* ---------------- Active navigation ---------------- */

    function updateActiveLink() {
        let currentId = "home";

        sections.forEach((section) => {
            const top = section.getBoundingClientRect().top;

            if (top <= 150) {
                currentId = section.id;
            }
        });

        navLinks.forEach((link) => {
            link.classList.toggle(
                "navbar__link--active",
                link.getAttribute("href") === `#${currentId}`
            );
        });
    }

    window.addEventListener("scroll", updateActiveLink, { passive: true });
    updateActiveLink();

    /* ---------------- About toggle ---------------- */

    aboutBtn.addEventListener("click", () => {
        const hidden = aboutSection.classList.toggle("about--hidden");

        aboutBtn.textContent = hidden
            ? "Show About Section"
            : "Hide About Section";

        if (!hidden) {
            aboutSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });

    /* ---------------- Form validation ---------------- */

    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = document.getElementById("name");
        const email = document.getElementById("email");
        const message = document.getElementById("message");

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        formMessage.textContent = "";
        formMessage.style.color = "";

        if (!name.value.trim()) {
            showFormError("Please enter your name.", name);
            return;
        }

        if (!emailPattern.test(email.value.trim())) {
            showFormError("Please enter a valid email address.", email);
            return;
        }

        if (message.value.trim().length < 10) {
            showFormError(
                "Message must be at least 10 characters.",
                message
            );
            return;
        }

        formMessage.textContent = "Message validated successfully ✓";
        formMessage.style.color = "#d7ad4f";
        contactForm.reset();
    });

    function showFormError(text, field) {
        formMessage.textContent = text;
        formMessage.style.color = "#e28b6b";
        field.focus();
    }

    /* ---------------- Keyboard shortcut ---------------- */

    document.addEventListener("keydown", (event) => {
        const tag = document.activeElement?.tagName;

        if (
            event.key.toLowerCase() === "d" &&
            tag !== "INPUT" &&
            tag !== "TEXTAREA"
        ) {
            themeBtn.click();
        }
    });
});
