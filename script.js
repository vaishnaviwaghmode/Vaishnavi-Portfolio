// ==============================
// Vaishnavi Portfolio JavaScript
// ==============================

// Portfolio loaded
console.log("Vaishnavi Portfolio Loaded Successfully!");

// ==============================
// Typing Effect
// ==============================

const typingText = [
    "Web Developer",
    "BCA Student",
    "Frontend Learner",
    "Future Full Stack Developer"
];

const heading = document.querySelector(".hero-text h2");

let textIndex = 0;
let charIndex = 0;
let deleting = false;

function typingEffect() {

    const currentText = typingText[textIndex];

    if (!deleting) {

        heading.textContent = currentText.substring(0, charIndex++);

        if (charIndex > currentText.length) {

            deleting = true;

            setTimeout(typingEffect, 1200);

            return;
        }

    } else {

        heading.textContent = currentText.substring(0, charIndex--);

        if (charIndex < 0) {

            deleting = false;

            textIndex++;

            if (textIndex >= typingText.length) {

                textIndex = 0;

            }

        }

    }

    setTimeout(typingEffect, deleting ? 50 : 100);

}

typingEffect();


// ==============================
// Active Navbar
// ==============================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if (pageYOffset >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") == "#" + current) {

            link.classList.add("active");

        }

    });

});


// ==============================
// Skill Card Hover
// ==============================

const skills = document.querySelectorAll(".skill-card");

skills.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-10px) scale(1.05)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0) scale(1)";

    });

});


// ==============================
// Project Card Hover
// ==============================

const projects = document.querySelectorAll(".project-card");

projects.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-10px)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0px)";

    });

});


// ==============================
// Contact Form
// ==============================

const form = document.querySelector("form");

form.addEventListener("submit", function(e){

    e.preventDefault();

    alert("Thank You 😊\nYour message has been received!");

    form.reset();

});


// ==============================
// Footer Year
// ==============================

const footer = document.querySelector("footer p");

const year = new Date().getFullYear();

footer.innerHTML = `© ${year} Vaishnavi Waghmode | All Rights Reserved`;


// ==============================
// Welcome Message
// ==============================

setTimeout(function(){

    console.log("Welcome Vaishnavi 🚀");

},1000);