/* ================= MOBILE MENU ================= */

const menuButton = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");


menuButton.addEventListener("click", function () {

    navLinks.classList.toggle("active");

});


/* ================= CLOSE MENU ================= */

const navigationLinks = document.querySelectorAll(".nav-links a");


navigationLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

    });

});


/* ================= SCROLL ANIMATION ================= */

const animatedElements = document.querySelectorAll(
    ".section, .skill-card, .project-card, .cert-card, .contact-card"
);


const observer = new IntersectionObserver(
    function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    },
    {
        threshold: 0.1
    }
);


animatedElements.forEach(function (element) {

    element.classList.add("hidden");

    observer.observe(element);

});