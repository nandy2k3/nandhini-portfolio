
// CONTACT FORM

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const subject = document.getElementById("subject").value;
        const message = document.getElementById("message").value;

        const recipient = "your-email@gmail.com";

        const body = `Name: ${name}
Email: ${email}

Message:
${message}`;

        const mailLink = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

        document.getElementById("formStatus").textContent =
            "Opening your email application...";

        window.location.href = mailLink;

    });

}


// Highlight active navigation link
const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {
    link.addEventListener("click", function () {

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");
    });
});



const menuToggle = document.getElementById("menu-toggle");
const navLinksMenu = document.getElementById("nav-links");

menuToggle.addEventListener("click", function () {
    navLinksMenu.classList.toggle("show");
});

// Close menu after clicking a link
navLinksMenu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", function () {
        navLinksMenu.classList.remove("show");
    });
});
