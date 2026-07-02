/*=========================================================
 Advanced Portfolio Website
 theme-switcher.js

 Features:
 ✔ Dark / Light Theme
 ✔ Local Storage
 ✔ Contact Form Validation
 ✔ Smooth Scrolling
 ✔ Scroll Animations
 ✔ Dynamic Footer Year
=========================================================*/

"use strict";

/*=========================================================
 DOM ELEMENTS
=========================================================*/

const themeButton = document.getElementById("theme-toggle");
const body = document.body;
const form = document.getElementById("contactForm");
const year = document.getElementById("year");

/*=========================================================
 LOAD SAVED THEME
=========================================================*/

function loadTheme() {

    const savedTheme = localStorage.getItem("portfolio-theme");

    if (savedTheme === "dark") {

        body.classList.add("dark-theme");

        if (themeButton) {

            themeButton.textContent = "☀";

        }

    }

}

loadTheme();

/*=========================================================
 TOGGLE THEME
=========================================================*/

function toggleTheme() {

    body.classList.toggle("dark-theme");

    const darkEnabled =
        body.classList.contains("dark-theme");

    localStorage.setItem(

        "portfolio-theme",

        darkEnabled ? "dark" : "light"

    );

    themeButton.textContent =
        darkEnabled ? "☀" : "🌙";

}

if (themeButton) {

    themeButton.addEventListener(

        "click",

        toggleTheme

    );

}

/*=========================================================
 SMOOTH SCROLL
=========================================================*/

document
    .querySelectorAll('a[href^="#"]')
    .forEach(link => {

        link.addEventListener("click", function (event) {

            const target =
                document.querySelector(
                    this.getAttribute("href")
                );

            if (target) {

                event.preventDefault();

                target.scrollIntoView({

                    behavior: "smooth"

                });

            }

        });

    });

/*=========================================================
 CONTACT FORM VALIDATION
=========================================================*/

function validateEmail(email) {

    const pattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return pattern.test(email);

}

function validateForm(event) {

    event.preventDefault();

    const inputs =
        form.querySelectorAll("input, textarea");

    const name =
        inputs[0].value.trim();

    const email =
        inputs[1].value.trim();

    const subject =
        inputs[2].value.trim();

    const message =
        inputs[3].value.trim();

    if (name.length < 3) {

        alert("Please enter a valid name.");

        return;

    }

    if (!validateEmail(email)) {

        alert("Please enter a valid email address.");

        return;

    }

    if (subject.length < 5) {

        alert("Subject must contain at least 5 characters.");

        return;

    }

    if (message.length < 20) {

        alert("Message should contain at least 20 characters.");

        return;

    }

    alert("Message sent successfully!");

    form.reset();

}

if (form) {

    form.addEventListener(

        "submit",

        validateForm

    );

}

/*=========================================================
 SCROLL ANIMATIONS
=========================================================*/

const observer = new IntersectionObserver(

    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    },

    {

        threshold: 0.2

    }

);

document.querySelectorAll(

    ".skill-card,.project-card,.hero,.about,.gallery img"

).forEach(item => {

    item.classList.add("hidden");

    observer.observe(item);

});

/*=========================================================
 DYNAMIC FOOTER YEAR
=========================================================*/

if (year) {

    year.textContent =
        new Date().getFullYear();

}

/*=========================================================
 SCROLL TO TOP BUTTON
=========================================================*/

const topButton =
    document.createElement("button");

topButton.innerHTML = "↑";

topButton.className = "top-btn";

document.body.appendChild(topButton);

Object.assign(topButton.style, {

    position: "fixed",
    bottom: "25px",
    right: "25px",
    width: "50px",
    height: "50px",
    borderRadius: "50%",
    border: "none",
    background: "#4361ee",
    color: "#fff",
    fontSize: "20px",
    cursor: "pointer",
    display: "none",
    boxShadow: "0 8px 20px rgba(0,0,0,.2)",
    transition: "0.3s"

});

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topButton.style.display = "block";

    }

    else {

        topButton.style.display = "none";

    }

});

topButton.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

/*=========================================================
 IMAGE HOVER EFFECT
=========================================================*/

const galleryImages =
    document.querySelectorAll(".gallery img");

galleryImages.forEach(image => {

    image.addEventListener("mouseenter", () => {

        image.style.transform = "scale(1.05)";

    });

    image.addEventListener("mouseleave", () => {

        image.style.transform = "scale(1)";

    });

});

/*=========================================================
 PAGE LOAD MESSAGE
=========================================================*/

window.addEventListener("load", () => {

    console.log(
        "Advanced Portfolio Website Loaded Successfully"
    );

});