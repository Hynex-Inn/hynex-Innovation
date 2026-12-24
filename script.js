/* =========================================================
   HYNEX INNOVATION
   Website Interactions
========================================================= */


/* =========================================================
   MOBILE MENU
========================================================= */

const menuButton = document.getElementById("menuButton");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {

    menuButton.addEventListener("click", () => {

        navLinks.classList.toggle("mobile-active");

    });

}


/* =========================================================
   CLOSE MOBILE MENU WHEN LINK IS CLICKED
========================================================= */

const navigationLinks = document.querySelectorAll(".nav-links a");

navigationLinks.forEach((link) => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("mobile-active");

    });

});


/* =========================================================
   SCROLL REVEAL
========================================================= */

const revealElements = document.querySelectorAll(
    ".section-heading, .about-content, .service-card, .process-item, .contact-grid, .cta-container"
);

const revealObserver = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("revealed");

                revealObserver.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.12
    }
);


revealElements.forEach((element) => {

    element.classList.add("reveal");

    revealObserver.observe(element);

});


/* =========================================================
   CONTACT FORM
========================================================= */

const contactForm = document.querySelector(".contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const service = document.getElementById("service").value;
        const message = document.getElementById("message").value.trim();

        if (!name || !email || !service || !message) {
            event.preventDefault();
            alert("Please complete all fields before submitting.");
            return;
        }

        const serviceField = document.createElement("input");
        serviceField.type = "hidden";
        serviceField.name = "Service";
        serviceField.value = service;
        contactForm.appendChild(serviceField);

        const nameField = document.getElementById("name");
        const emailField = document.getElementById("email");
        const messageField = document.getElementById("message");

        nameField.name = "name";
        emailField.name = "email";
        messageField.name = "message";
    });
}

/* =========================================================
   NAVBAR SCROLL EFFECT
========================================================= */

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 40) {

        navbar.classList.add("navbar-scrolled");

    } else {

        navbar.classList.remove("navbar-scrolled");

    }

});


/* =========================================================
   CURRENT YEAR
========================================================= */

const currentYear = new Date().getFullYear();

const footerYear = document.querySelector(".footer-bottom span");

if (footerYear) {

    footerYear.textContent =
        `© ${currentYear} Hynex Innovation. All rights reserved.`;

}




/* ========================================
   HYNEX INNOVATION - ANIMATED COUNTERS
======================================== */

(function () {

    function initializeImpact() {

        const impact = document.querySelector("#impact");
        const counters = document.querySelectorAll(".impact-counter");
        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        if (!impact || !counters.length || reducedMotion) return;

        if (!("IntersectionObserver" in window)) return;

        const observer = new IntersectionObserver((entries) => {

            entries.forEach((entry) => {

                if (!entry.isIntersecting) return;

                counters.forEach((counter) => {

                    const target = Number(counter.dataset.target);
                    const duration = 1800;
                    const startTime = performance.now();

                    function updateCounter(now) {

                        const progress = Math.min(
                            (now - startTime) / duration, 1
                        );

                        const eased = 1 - Math.pow(1 - progress, 3);

                        counter.textContent = Math.floor(
                            target * eased
                        );

                        if (progress < 1) {
                            requestAnimationFrame(updateCounter);
                        } else {
                            counter.textContent = target;
                        }

                    }

                    requestAnimationFrame(updateCounter);

                });

                observer.disconnect();

            });

        }, { threshold: 0.2 });

        observer.observe(impact);

    }


    /* ========================================
       TESTIMONIAL CAROUSEL
    ======================================== */

    function initializeTestimonials() {

        const track = document.querySelector(".testimonial-track");
        const prev = document.querySelector(".testimonial-prev");
        const next = document.querySelector(".testimonial-next");
        const controls = document.querySelector(".testimonial-controls");

        if (!track || !prev || !next) return;

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        const behavior = reducedMotion ? "instant" : "smooth";

        function getScrollAmount() {

            const card = track.querySelector(".testimonial-card");

            if (!card) return track.clientWidth;

            const gap = parseFloat(
                getComputedStyle(track).columnGap
            ) || 24;

            return card.offsetWidth + gap;

        }

        function updateControls() {

            const canScroll =
                track.scrollWidth > track.clientWidth + 5;

            if (controls) {
                controls.style.display = canScroll ? "flex" : "none";
            }

        }

        next.addEventListener("click", function () {

            const maxScroll =
                track.scrollWidth - track.clientWidth;

            if (track.scrollLeft >= maxScroll - 5) {

                track.scrollTo({
                    left: 0,
                    behavior: behavior
                });

            } else {

                track.scrollBy({
                    left: getScrollAmount(),
                    behavior: behavior
                });

            }

        });

        prev.addEventListener("click", function () {

            if (track.scrollLeft <= 5) {

                track.scrollTo({
                    left: track.scrollWidth - track.clientWidth,
                    behavior: behavior
                });

            } else {

                track.scrollBy({
                    left: -getScrollAmount(),
                    behavior: behavior
                });

            }

        });

// Initialize testimonial controls near the visible area

if ("IntersectionObserver" in window) {

    const controlsObserver = new IntersectionObserver(
        (entries, observer) => {

            if (entries.some(entry => entry.isIntersecting)) {

                updateControls();

                window.addEventListener(
                    "resize",
                    updateControls
                );

                observer.disconnect();
            }

        },
        {
            rootMargin: "300px 0px"
        }
    );

    controlsObserver.observe(track);

} else {

    window.addEventListener("resize", updateControls);

    updateControls();

}

    }


    function initializeNewSections() {

        initializeImpact();
        initializeTestimonials();

    }

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initializeNewSections
        );

    } else {

        initializeNewSections();

    }

})();
