
// ========================================
// MOBILE NAVIGATION
// ========================================

const menuToggle = document.querySelector(".menu-toggle");
const sidebar = document.querySelector(".sidebar");
const backdrop = document.querySelector(".menu-backdrop");


// OPEN MENU
function openMenu() {

    if (!sidebar || !backdrop || !menuToggle) return;

    sidebar.classList.add("is-open");

    backdrop.hidden = false;

    backdrop.classList.add("is-visible");

    menuToggle.setAttribute("aria-expanded", "true");

    menuToggle.setAttribute("aria-label", "Tutup navigasi");

}


// CLOSE MENU
function closeMenu() {

    if (!sidebar || !backdrop || !menuToggle) return;

    sidebar.classList.remove("is-open");

    backdrop.classList.remove("is-visible");

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.setAttribute("aria-label", "Buka navigasi");

    setTimeout(() => {

        if (!backdrop.classList.contains("is-visible")) {

            backdrop.hidden = true;

        }

    }, 320);

}


// MENU BUTTON EVENT
if (menuToggle && sidebar && backdrop) {

    menuToggle.addEventListener("click", () => {

        const isOpen =
            menuToggle.getAttribute("aria-expanded") === "true";

        if (isOpen) {

            closeMenu();

        } else {

            openMenu();

        }

    });


    // CLOSE WHEN CLICKING OUTSIDE
    backdrop.addEventListener("click", closeMenu);


    // CLOSE WITH ESCAPE
    document.addEventListener("keydown", (event) => {

        if (
            event.key === "Escape" &&
            menuToggle.getAttribute("aria-expanded") === "true"
        ) {

            closeMenu();

        }

    });


    // CLOSE AFTER CLICKING NAVIGATION
    document.querySelectorAll(".side-nav .nav-link").forEach(link => {

        link.addEventListener("click", closeMenu);

    });


    // CLOSE WHEN RETURNING TO DESKTOP
    window.addEventListener("resize", () => {

        if (
            window.innerWidth > 900 &&
            menuToggle.getAttribute("aria-expanded") === "true"
        ) {

            closeMenu();

        }

    });

}



// ========================================
// FOOTER YEAR
// ========================================

const yearElement = document.querySelector("#year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}



// ========================================
// PROJECT CARD
// ========================================

const projectCards = document.querySelectorAll(".project-card");

projectCards.forEach(card => {

    card.addEventListener("click", (event) => {

        // Prevent placeholder links
        if (card.getAttribute("href") === "#") {

            event.preventDefault();

        }

    });

});



// ========================================
// ALL PROJECT BUTTON
// ========================================

const allProjectsButton = document.querySelector("#allProjectsButton");

if (allProjectsButton) {

    allProjectsButton.addEventListener("click", (event) => {

        if (allProjectsButton.getAttribute("href") === "#") {

            event.preventDefault();

        }

    });

}



// ========================================
// RUNNING TEXT
// ========================================

const marquee = document.querySelector(".vertical-marquee");

const marqueeTrack = document.querySelector(
    ".vertical-marquee-track"
);


// CHECK RUNNING TEXT ELEMENT
if (marquee && marqueeTrack) {

    // Animation speed
    const marqueeSpeed = 22;


    // SET ANIMATION DURATION
    marqueeTrack.style.setProperty(
        "--marquee-duration",
        `${marqueeSpeed}s`
    );


    // CHECK USER MOTION PREFERENCE
    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );


    // START ANIMATION
    function startMarquee() {

        if (reducedMotion.matches) {

            marqueeTrack.classList.remove("is-running");

            return;

        }

        marqueeTrack.classList.add("is-running");

    }


    // INITIALIZE RUNNING TEXT
    startMarquee();


    // PAUSE WHEN MOUSE ENTERS
    marquee.addEventListener("mouseenter", () => {

        marqueeTrack.style.animationPlayState = "paused";

    });


    // RESUME WHEN MOUSE LEAVES
    marquee.addEventListener("mouseleave", () => {

        marqueeTrack.style.animationPlayState = "running";

    });


    // UPDATE WHEN MOTION PREFERENCE CHANGES
    reducedMotion.addEventListener("change", startMarquee);

}
