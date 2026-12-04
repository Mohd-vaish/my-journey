document.addEventListener("DOMContentLoaded", function () {

    /* =========================
       1. MOBILE MENU
    ========================= */

    const menuIcon = document.querySelector(".menu-icon");

    const navbar = document.querySelector(".navbar");

    const menuIconElement = menuIcon.querySelector("i");


    menuIcon.addEventListener("click", function () {

        navbar.classList.toggle("active");

        menuIconElement.classList.toggle("fa-bars");

        menuIconElement.classList.toggle("fa-xmark");

    });


    /* =========================
       2. CLOSE MENU ON CLICK
    ========================= */

    const navLinks = document.querySelectorAll(".navbar a");


    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            navbar.classList.remove("active");

            menuIconElement.classList.add("fa-bars");

            menuIconElement.classList.remove("fa-xmark");

        });

    });


    /* =========================
       3. HEADER SHADOW
    ========================= */

    const header = document.querySelector(".header");


    window.addEventListener("scroll", function () {

        if (window.scrollY > 50) {

            header.classList.add("scrolled");

        } else {

            header.classList.remove("scrolled");

        }

    });


    /* =========================
       4. ACTIVE NAVBAR
    ========================= */

    const sections = document.querySelectorAll("section[id]");


    function updateActiveLink() {

        let currentSection = "home";

        sections.forEach(function (section) {

            const sectionTop = section.offsetTop - 150;

            if (window.scrollY >= sectionTop) {

                currentSection = section.getAttribute("id");

            }

        });


        navLinks.forEach(function (link) {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + currentSection) {

                link.classList.add("active");

            }

        });

    }


    window.addEventListener("scroll", updateActiveLink);

    updateActiveLink();


    /* =========================
       5. CONSOLE MESSAGE
    ========================= */

    console.log("Portfolio Loaded Successfully!");

});