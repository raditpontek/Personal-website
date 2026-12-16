
// ======================================
// MOBILE NAVIGATION
// ======================================

const menuToggle = document.querySelector(".menu-toggle");
const sidebar = document.querySelector(".sidebar");
const backdrop = document.querySelector(".menu-backdrop");

const navLinks = document.querySelectorAll(".nav-link");

// Membuka menu
function openMenu() {
    sidebar.classList.add("is-open");
    backdrop.classList.add("is-visible");
    backdrop.hidden = false;

    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Tutup navigasi");

    document.body.classList.add("menu-open");
}

// Menutup menu
function closeMenu() {
    sidebar.classList.remove("is-open");
    backdrop.classList.remove("is-visible");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Buka navigasi");

    document.body.classList.remove("menu-open");

    // Menunggu animasi selesai
    setTimeout(() => {
        if (!backdrop.classList.contains("is-visible")) {
            backdrop.hidden = true;
        }
    }, 320);
}

// Klik hamburger
menuToggle.addEventListener("click", () => {
    const isOpen =
        menuToggle.getAttribute("aria-expanded") === "true";

    if (isOpen) {
        closeMenu();
    } else {
        openMenu();
    }
});


// ======================================
// CLOSE MENU OUTSIDE CLICK
// ======================================

backdrop.addEventListener("click", () => {
    closeMenu();
});


// ======================================
// CLOSE MENU WITH ESCAPE KEY
// ======================================

document.addEventListener("keydown", (event) => {
    if (
        event.key === "Escape" &&
        menuToggle.getAttribute("aria-expanded") === "true"
    ) {
        closeMenu();
    }
});


// ======================================
// NAVIGATION ACTIVE STATE
// ======================================

navLinks.forEach((link) => {

    link.addEventListener("click", () => {

        navLinks.forEach((item) => {
            item.classList.remove("active");
        });

        link.classList.add("active");

        closeMenu();

    });

});


// ======================================
// AUTOMATIC FOOTER YEAR
// ======================================

const yearElement = document.querySelector("#year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// ======================================
// CLOSE MENU WHEN RESIZE TO DESKTOP
// ======================================

window.addEventListener("resize", () => {

    if (
        window.innerWidth > 900 &&
        menuToggle.getAttribute("aria-expanded") === "true"
    ) {
        closeMenu();
    }

});
