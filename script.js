// =================================
// BOY SCOUTS WEBSITE JAVASCRIPT
// =================================


// 1. WELCOME POP-UP
window.addEventListener("load", function() {

    setTimeout(function() {
        alert("⚜ Welcome to the Boy Scouts of the Philippines! ⚜\n\nBe Prepared. Be Responsible. Serve Others.");
    }, 500);

});


// 2. SCROLL REVEAL ANIMATION
const revealElements = document.querySelectorAll(
    ".main, .feature, .advantages, .club-info, .schedule, .gallery, .registration"
);

const observer = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach(function(element) {
    element.classList.add("reveal");
    observer.observe(element);
});


// 3. REGISTRATION FORM
const form = document.querySelector(".registration form");

if (form) {

    form.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.querySelector(
            'input[name="fullname"]'
        ).value.trim();

        const grade = document.querySelector(
            'input[name="grade"]'
        ).value.trim();

        if (!name || !grade) {
            alert("Please complete all required information!");
            return;
        }

        alert(
            "⚜ REGISTRATION SUCCESSFUL! ⚜\n\n" +
            "Welcome, " + name + "!\n" +
            "Grade and Section: " + grade +
            "\n\nThank you for your interest in joining our Scout Club!"
        );

        form.reset();

    });

}


// 4. IMAGE GALLERY LIGHTBOX
const galleryImages = document.querySelectorAll(
    ".gallery-container img"
);

galleryImages.forEach(function(image) {

    image.style.cursor = "pointer";

    image.addEventListener("click", function() {

        const overlay = document.createElement("div");

        overlay.className = "lightbox";

        const enlargedImage = document.createElement("img");
        enlargedImage.src = image.src;
        enlargedImage.alt = image.alt;

        const closeButton = document.createElement("span");
        closeButton.innerHTML = "&times;";
        closeButton.className = "lightbox-close";

        overlay.appendChild(closeButton);
        overlay.appendChild(enlargedImage);

        document.body.appendChild(overlay);

        closeButton.addEventListener("click", function() {
            overlay.remove();
        });

        overlay.addEventListener("click", function(event) {
            if (event.target === overlay) {
                overlay.remove();
            }
        });

    });

});


// 5. BACK TO TOP BUTTON
const topButton = document.createElement("button");

topButton.innerHTML = "↑";
topButton.className = "back-to-top";

document.body.appendChild(topButton);

window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {
        topButton.classList.add("visible");
    } else {
        topButton.classList.remove("visible");
    }

});

topButton.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// 6. ACTIVE NAVIGATION
const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.forEach(function(item) {
            item.classList.remove("active");
        });

        link.classList.add("active");

    });

});


// 7. AUTOMATIC COPYRIGHT YEAR
const copyright = document.querySelector(".copyright");

if (copyright) {
    copyright.textContent =
        "© " + new Date().getFullYear() +
        " Boy Scouts of the Philippines | All Rights Reserved.";
}


// 8. CONSOLE MESSAGE
console.log(
    "⚜ BOY SCOUTS OF THE PHILIPPINES ⚜\n" +
    "Be Prepared! Always ready to help and serve."
);
