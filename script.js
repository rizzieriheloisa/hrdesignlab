
// ANIMAÇÃO DE ENTRADA

document.body.classList.add("animations-ready");


// ANIMAÇÕES DURANTE A ROLAGEM

const elements = document.querySelectorAll(
    "section:not(.hero), .project-card, .services-grid article, .education-item"
);

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.1
});

elements.forEach((element) => {

    element.classList.add("reveal");

    observer.observe(element);

});


// MENU ATIVO

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".header nav a");

function updateMenu() {

    let current = "";

    sections.forEach((section) => {

        const sectionTop = section.offsetTop;

        if (window.scrollY >= sectionTop - 180) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach((link) => {

        link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + current
        );

    });

}


// BARRA DE PROGRESSO

const progressBar = document.createElement("div");

progressBar.className = "scroll-progress";

progressBar.setAttribute("aria-hidden", "true");

document.body.appendChild(progressBar);

function updateProgress() {

    const scrollTop = window.scrollY;

    const documentHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    const progress = documentHeight > 0
        ? (scrollTop / documentHeight) * 100
        : 0;

    progressBar.style.width = progress + "%";

}

window.addEventListener("scroll", () => {

    updateMenu();

    updateProgress();

});

window.addEventListener("resize", updateProgress);

updateMenu();

updateProgress();
