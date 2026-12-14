
/* =========================================================
   CODE WITH ANKIT
   Main JavaScript File
   Lightweight | Responsive | No External Dependencies
========================================================= */

"use strict";


/* =========================
   1. DOM READY
========================= */

document.addEventListener("DOMContentLoaded", function () {

    /* =========================
       2. AUTOMATIC COPYRIGHT YEAR
    ========================= */

    const yearElement = document.getElementById("current-year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

/* =========================
   MOBILE NAVIGATION
========================= */

const menuButton = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

if (menuButton && navMenu) {

    menuButton.addEventListener("click", function () {

        const isOpen = navMenu.classList.toggle("active");

        menuButton.setAttribute("aria-expanded", String(isOpen));

        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

        const icon = menuButton.querySelector("i");

        if (icon) {
            icon.classList.toggle("fa-bars", !isOpen);
            icon.classList.toggle("fa-xmark", isOpen);
        }

    });

    navMenu.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            navMenu.classList.remove("active");
            menuButton.setAttribute("aria-expanded", "false");

            const icon = menuButton.querySelector("i");

            if (icon) {
                icon.classList.add("fa-bars");
                icon.classList.remove("fa-xmark");
            }

        });

    });

}


    /* =========================
       4. SMOOTH SCROLLING
    ========================= */

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") {
                return;
            }

            const targetElement = document.querySelector(targetId);

            if (targetElement) {

                event.preventDefault();

                targetElement.scrollIntoView({
                    behavior: window.matchMedia(
                        "(prefers-reduced-motion: reduce)"
                    ).matches ? "auto" : "smooth",
                    block: "start"
                });

            }

        });

    });


    /* =========================
       5. HEADER SCROLL EFFECT
    ========================= */

    const header = document.querySelector(".navbar, .site-header");

    function updateHeader() {

        if (!header) {
            return;
        }

        if (window.scrollY > 30) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }

    }

    window.addEventListener("scroll", updateHeader, {
        passive: true
    });

    updateHeader();


    /* =========================
       6. ACTIVE NAVIGATION LINK
    ========================= */

    const currentPage = window.location.pathname
        .split("/")
        .pop() || "index.html";

    document.querySelectorAll(
        ".navbar .nav-links a, .navbar ul a"
    ).forEach(function (link) {

        const linkPage = link.getAttribute("href");

        if (!linkPage || linkPage.startsWith("#")) {
            return;
        }

        const normalizedLink = linkPage.split("/").pop();

        if (normalizedLink === currentPage) {

            link.classList.add("active");
            link.setAttribute("aria-current", "page");

        }

    });


    /* =========================
       7. BACK TO TOP BUTTON
    ========================= */

    const backToTop = document.querySelector(
        "#back-to-top, .back-to-top"
    );

    if (backToTop) {

        function updateBackToTop() {

            if (window.scrollY > 400) {
                backToTop.classList.add("show");
            } else {
                backToTop.classList.remove("show");
            }

        }

        window.addEventListener("scroll", updateBackToTop, {
            passive: true
        });

        backToTop.addEventListener("click", function () {

            window.scrollTo({
                top: 0,
                behavior: window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                ).matches ? "auto" : "smooth"
            });

        });

        updateBackToTop();

    }


    /* =========================
       8. EXTERNAL LINKS SECURITY
    ========================= */

    document.querySelectorAll('a[target="_blank"]').forEach(
        function (link) {

            link.setAttribute("rel", "noopener noreferrer");

        }
    );


    /* =========================
       9. IMAGE LOADING
    ========================= */

    document.querySelectorAll("img").forEach(function (img) {

        if (!img.hasAttribute("loading")) {
            img.setAttribute("loading", "lazy");
        }

        if (!img.hasAttribute("decoding")) {
            img.setAttribute("decoding", "async");
        }

    });


    /* =========================
       10. CONTACT EMAIL LINKS
    ========================= */

    document.querySelectorAll("[data-email]").forEach(
        function (element) {

            const email = element.getAttribute("data-email");

            if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

                element.setAttribute("href", "mailto:" + email);

            }

        }
    );


    /* =========================
       11. CURRENT PAGE CONSOLE INFO
    ========================= */

    console.log(
        "%cCodeWithAnkit",
        "color: #2563eb; font-size: 22px; font-weight: bold;"
    );

    console.log(
        "%cWebsite loaded successfully.",
        "color: #16a34a; font-size: 13px;"
    );

});
