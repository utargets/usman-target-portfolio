const studentName = "Usman Target";
let course = "Computer Science";
let currentSubject = "JavaScript";
const iLearning = "I am learning JavaScript";

console.log(studentName);
console.log(course);
console.log(currentSubject);
console.log(iLearning);


const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

        menuToggle.textContent = isOpen ? "✕" : "☰";

    });


    // CLOSE MENU AFTER CLICKING A LINK
    const navItems = document.querySelectorAll(".nav-links a");

    navItems.forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute("aria-label", "Open navigation menu");

            menuToggle.textContent = "☰";

        });

    });


    // CLOSE MENU WITH ESCAPE KEY
    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            navLinks.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute("aria-label", "Open navigation menu");

            menuToggle.textContent = "☰";

        }

    });


    window.addEventListener("resize", function () {
        if (window.innerWidth > 900) {
            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation menu");
            menuToggle.textContent = "☰";
        }

    });

}

const currentYear = document.getElementById("current-year");
if (currentYear) {
    currentYear.textContent = new Date().getFullYear();

}


const backToTop = document.getElementById("back-to-top");
if (backToTop) {
    window.addEventListener("scroll", function () {

        if (window.scrollY > 300) {
            backToTop.style.display = "block";
        } else {
            backToTop.style.display = "none";
        }

    });

    backToTop.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}

const typingText = document.getElementById("typing-text");
if (typingText) {
    const titles = [
        "CYBERSECURITY ENTHUSIAST",
        "ASPIRING ETHICAL HACKER",
        "WEB DEVELOPER",
        "GRAPHIC DESIGNER"
    ];

    let titleIndex = 0;
    let characterIndex = 0;
    let deleting = false;
    function typeEffect() {
        const currentTitle = titles[titleIndex];
        if (deleting) {
            characterIndex--;
        } else {
            characterIndex++;
        }

        typingText.textContent = currentTitle.substring(0, characterIndex);
        let speed = deleting ? 50 : 100;
        if (!deleting && characterIndex === currentTitle.length) {
            deleting = true;
            speed = 1500;

        } else if (deleting && characterIndex === 0) {
            deleting = false;
            titleIndex++;
            if (titleIndex === titles.length) {
                titleIndex = 0;
            }
            speed = 500;
        }
        setTimeout(typeEffect, speed);
    }

    typeEffect();

}


const themeToggle = document.getElementById("theme-toggle");
if (themeToggle) {
    themeToggle.addEventListener("click", function () {
        document.body.classList.toggle("light-mode");

        const isLightMode = document.body.classList.contains("light-mode");
        if (isLightMode) {
            themeToggle.textContent = "🌙";
            themeToggle.setAttribute("aria-label", "Switch to dark mode");

        } else {
            themeToggle.textContent = "☀️";
            themeToggle.setAttribute("aria-label", "Switch to light mode");
        }

    });

}