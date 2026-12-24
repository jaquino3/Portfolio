// ==========================================
// ENABLE JAVASCRIPT STYLING
// ==========================================

document.documentElement.classList.add("js");


// ==========================================
// MOBILE NAVIGATION
// ==========================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", String(isOpen));

    });

    document.querySelectorAll(".nav-links a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            navLinks.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.focus();

        }

    });

    window.addEventListener("resize", () => {

        if (window.innerWidth > 600) {

            navLinks.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

        }

    });

}


// ==========================================
// AUTOMATIC COPYRIGHT YEAR
// ==========================================

const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


// ==========================================
// SCROLL REVEAL ANIMATIONS
// ==========================================

const sections = document.querySelectorAll(".section");

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


if (prefersReducedMotion) {

    sections.forEach(section => {

        section.classList.add("visible");

    });

}

else if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    }, {

        threshold: 0.12

    });

    sections.forEach(section => {

        observer.observe(section);

    });

}

else {

    sections.forEach(section => {

        section.classList.add("visible");

    });

}


// ==========================================
// HELLO WORLD RANDOMIZED GLITCH ANIMATION
// ==========================================

const helloBurst = document.getElementById("helloBurst");

if (helloBurst && !prefersReducedMotion) {

    // AVAILABLE TYPOGRAPHY STYLES

    const glitchStyles = [

        "style-marker",
        "style-caveat",
        "style-sedgwick",
        "style-space",
        "style-comic"

    ];


    // ALL ANIMATION CLASSES

    const animationClasses = [

        ...glitchStyles,
        "glitching",
        "grayscale",
        "distort"

    ];


    // RANDOM NUMBER GENERATOR

    function randomBetween(min, max) {

        return Math.random() * (max - min) + min;

    }


    // RANDOM TYPOGRAPHY SELECTION

    function randomStyle() {

        return glitchStyles[
            Math.floor(Math.random() * glitchStyles.length)
        ];

    }


    // REMOVE PREVIOUS EFFECTS

    function resetGlitch() {

        helloBurst.classList.remove(...animationClasses);

    }


    // RANDOMIZED GLITCH SEQUENCE

    function randomGlitch() {

        resetGlitch();

        // Select a new font

        helloBurst.classList.add(randomStyle());


        // Select animation sequence

        const sequence = Math.floor(Math.random() * 5);


        // Random animation duration

        const duration = randomBetween(250, 650);


        // SEQUENCE 1:
        // FONT CHANGE → RGB GLITCH → GRAYSCALE

        if (sequence === 0) {

            setTimeout(() => {

                helloBurst.classList.add("glitching");

            }, duration);


            setTimeout(() => {

                helloBurst.classList.remove("glitching");

                helloBurst.classList.add("grayscale");

            }, duration * 2);

        }


        // SEQUENCE 2:
        // FONT CHANGE → DISTORTION → RGB GLITCH

        else if (sequence === 1) {

            helloBurst.classList.add("distort");


            setTimeout(() => {

                helloBurst.classList.remove("distort");

                helloBurst.classList.add("glitching");

            }, duration);

        }


        // SEQUENCE 3:
        // FONT CHANGE → GRAYSCALE → RGB GLITCH

        else if (sequence === 2) {

            helloBurst.classList.add("grayscale");


            setTimeout(() => {

                helloBurst.classList.remove("grayscale");

                helloBurst.classList.add("glitching");

            }, duration);

        }


        // SEQUENCE 4:a
        // FONT CHANGE → RGB GLITCH → DISTORTION

        else if (sequence === 3) {

            helloBurst.classList.add("glitching");


            setTimeout(() => {

                helloBurst.classList.remove("glitching");

                helloBurst.classList.add("distort");

            }, duration);

        }


        // SEQUENCE 5:
        // COMBINED INTENSE GLITCH

        else {

            helloBurst.classList.add(
                "glitching",
                "distort"
            );


            setTimeout(() => {

                helloBurst.classList.remove("distort");

                helloBurst.classList.add("grayscale");

            }, duration);

        }


        // RESET ALL EFFECTS

        setTimeout(() => {

            resetGlitch();

        }, duration * 3);


        // RANDOM DELAY BEFORE NEXT GLITCH

        setTimeout(

            randomGlitch,

            randomBetween(1800, 3500)

        );

    }


    // START ANIMATION

    setTimeout(randomGlitch, 1500);

}
