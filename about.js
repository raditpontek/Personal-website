
// ========================================
// MOBILE NAVIGATION
// ========================================

const menuToggle = document.querySelector(".menu-toggle");
const sidebar = document.querySelector(".sidebar");
const backdrop = document.querySelector(".menu-backdrop");

let closeMenuTimeout;


// OPEN MENU
function openMenu() {

    if (!menuToggle || !sidebar || !backdrop) return;

    clearTimeout(closeMenuTimeout);

    sidebar.classList.add("is-open");

    backdrop.hidden = false;
    backdrop.classList.add("is-visible");

    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Tutup navigasi");

}


// CLOSE MENU
function closeMenu() {

    if (!menuToggle || !sidebar || !backdrop) return;

    sidebar.classList.remove("is-open");
    backdrop.classList.remove("is-visible");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Buka navigasi");

    clearTimeout(closeMenuTimeout);

    closeMenuTimeout = setTimeout(() => {

        if (!sidebar.classList.contains("is-open")) {
            backdrop.hidden = true;
        }

    }, 320);

}


// HAMBURGER EVENT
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
// VERTICAL RUNNING TEXT
// ========================================

const marquee = document.querySelector(".vertical-marquee");

const marqueeTrack = document.querySelector(
    ".vertical-marquee-track"
);


// RUNNING TEXT SETTINGS
if (marquee && marqueeTrack) {

    // Kecepatan animasi dalam detik.
    // Angka kecil = lebih cepat.
    // Angka besar = lebih lambat.

    const marqueeSpeed = 22;


    // SET ANIMATION SPEED
    marqueeTrack.style.setProperty(
        "--marquee-duration",
        `${marqueeSpeed}s`
    );


    // CHECK REDUCED MOTION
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


    // INITIALIZE
    startMarquee();


    // UPDATE ACCESSIBILITY SETTING
    reducedMotion.addEventListener("change", startMarquee);

}



// ========================================
// SOCIAL MEDIA CARD
// ========================================

// Hover effect ditangani oleh CSS.
// Tidak memerlukan JavaScript tambahan.


// ========================================
// END OF JAVASCRIPT
// ========================================
