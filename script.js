
/* =====================================
   HEMANTH KUMAR - PORTFOLIO JAVASCRIPT
===================================== */


/* =====================================
   1. MOBILE NAVIGATION
===================================== */

const menuBtn = document.getElementById("menu-btn");
const navbar = document.querySelector(".navbar");

const navLinks = document.querySelectorAll(".navbar a");

if (menuBtn && navbar) {

    // Open and close mobile menu
    menuBtn.addEventListener("click", function () {

        navbar.classList.toggle("active");

        if (navbar.classList.contains("active")) {
            menuBtn.textContent = "✕";
            menuBtn.setAttribute("aria-label", "Close navigation menu");
        } else {
            menuBtn.textContent = "☰";
            menuBtn.setAttribute("aria-label", "Open navigation menu");
        }

    });


    // Close menu after clicking a navigation link
    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            navbar.classList.remove("active");

            menuBtn.textContent = "☰";
            menuBtn.setAttribute("aria-label", "Open navigation menu");

        });

    });


    // Close menu when clicking outside
    document.addEventListener("click", function (event) {

        if (
            !navbar.contains(event.target) &&
            !menuBtn.contains(event.target)
        ) {

            navbar.classList.remove("active");

            menuBtn.textContent = "☰";
            menuBtn.setAttribute("aria-label", "Open navigation menu");

        }

    });

}


/* =====================================
   2. AUTOMATIC FOOTER YEAR
===================================== */

const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


/* =====================================
   3. PROFILE IMAGE CHECK
===================================== */

const profilePic = document.querySelector(".profile-pic");

if (profilePic) {

    profilePic.addEventListener("error", function () {

        console.log(
            "Profile image not found. Please check that profile.jpg is inside the HEM folder."
        );

    });

}


/* =====================================
   4. SMOOTH NAVIGATION
===================================== */

document.querySelectorAll('a[href^="#"]').forEach(function (link) {

    link.addEventListener("click", function (event) {

        const targetId = this.getAttribute("href");

        const targetSection = document.querySelector(targetId);

        if (targetSection) {

            event.preventDefault();

            targetSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});


/* =====================================
   5. COMPANY LOGO ERROR HANDLING
===================================== */

const companyLogos = document.querySelectorAll(".company-item img");

companyLogos.forEach(function (logo) {

    logo.addEventListener("error", function () {

        logo.style.display = "none";

        console.log(
            "A company logo could not be loaded. Check your internet connection."
        );

    });

});

