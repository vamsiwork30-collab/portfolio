/* ==========================================
   MOBILE MENU
========================================== */

const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

if (menuBtn && navbar) {
    menuBtn.addEventListener("click", () => {
        navbar.classList.toggle("open");
    });
}


/* ==========================================
   CLOSE MOBILE MENU
========================================== */

document.querySelectorAll(".nav-link").forEach(link => {

    link.addEventListener("click", () => {

        if (navbar) {
            navbar.classList.remove("open");
        }

    });

});


/* ==========================================
   ACTIVE NAVIGATION
========================================== */

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

function updateActiveNavigation() {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 180;

        const sectionBottom =
            sectionTop + section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionBottom
        ) {
            currentSection = section.id;
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        const href =
            link.getAttribute("href");

        if (href === "#" + currentSection) {
            link.classList.add("active");
        }

    });

}

window.addEventListener(
    "scroll",
    updateActiveNavigation
);

updateActiveNavigation();


/* ==========================================
   PARTICLES
========================================== */

const particleContainer =
    document.getElementById("particles");

if (particleContainer) {

    for (let i = 0; i < 70; i++) {

        const particle =
            document.createElement("span");

        particle.classList.add("particle");

        particle.style.left =
            Math.random() * 100 + "vw";

        particle.style.animationDuration =
            (Math.random() * 10 + 8) + "s";

        particle.style.animationDelay =
            Math.random() * 10 + "s";

        particle.style.opacity =
            Math.random();

        particleContainer.appendChild(
            particle
        );
    }

}


/* ==========================================
   BACK TO TOP BUTTON
========================================== */

const topBtn =
    document.getElementById("topBtn");

if (topBtn) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 500) {

            topBtn.classList.add("show");

        } else {

            topBtn.classList.remove("show");

        }

    });

    topBtn.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


/* ==========================================
   TYPING EFFECT
========================================== */

const role =
    document.getElementById("role");

const roles = [
    "AI & Machine Learning Developer",
    "Python Developer",
    "Machine Learning Enthusiast",
    "Artificial Intelligence Developer"
];

let roleIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeEffect() {

    if (!role) {
        return;
    }

    const currentRole =
        roles[roleIndex];

    if (!deleting) {

        role.textContent =
            currentRole.substring(
                0,
                characterIndex + 1
            );

        characterIndex++;

        if (
            characterIndex ===
            currentRole.length
        ) {

            deleting = true;

            setTimeout(
                typeEffect,
                1800
            );

            return;
        }

        setTimeout(
            typeEffect,
            80
        );

    } else {

        role.textContent =
            currentRole.substring(
                0,
                characterIndex - 1
            );

        characterIndex--;

        if (characterIndex === 0) {

            deleting = false;

            roleIndex =
                (roleIndex + 1) %
                roles.length;

            setTimeout(
                typeEffect,
                300
            );

            return;
        }

        setTimeout(
            typeEffect,
            40
        );

    }

}

typeEffect();


/* ==========================================
   CARD MOUSE GLOW
========================================== */

const cards = document.querySelectorAll(
    ".skill-card, " +
    ".project-card, " +
    ".certificate, " +
    ".contact-box"
);

cards.forEach(card => {

    card.addEventListener(
        "mousemove",
        event => {

            const rect =
                card.getBoundingClientRect();

            const x =
                event.clientX - rect.left;

            const y =
                event.clientY - rect.top;

            card.style.background = `
                radial-gradient(
                    circle at ${x}px ${y}px,
                    rgba(0, 157, 255, 0.15),
                    rgba(3, 24, 48, 0.9) 45%
                )
            `;

        }
    );

    card.addEventListener(
        "mouseleave",
        () => {

            card.style.background = "";

        }
    );

});


/* ==========================================
   SCROLL REVEAL ANIMATION
========================================== */

const revealElements =
    document.querySelectorAll(
        ".about-content, " +
        ".skill-card, " +
        ".project-card, " +
        ".education-card, " +
        ".certificate, " +
        ".contact-box"
    );


if ("IntersectionObserver" in window) {

    const revealObserver =
        new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target.style.opacity =
                            "1";

                        entry.target.style.transform =
                            "translateY(0)";

                        revealObserver.unobserve(
                            entry.target
                        );

                    }

                });

            },
            {
                threshold: 0.1
            }
        );


    revealElements.forEach(element => {

        element.style.opacity = "0";

        element.style.transform =
            "translateY(25px)";

        element.style.transition =
            "opacity 0.7s ease, " +
            "transform 0.7s ease";

        revealObserver.observe(
            element
        );

    });

} else {

    revealElements.forEach(element => {

        element.style.opacity = "1";
        element.style.transform =
            "translateY(0)";

    });

}


/* ==========================================
   PROFILE IMAGE FALLBACK
========================================== */

const profileImage =
    document.querySelector(
        ".portrait-frame img"
    );

if (profileImage) {

    profileImage.addEventListener(
        "error",
        () => {

            profileImage.style.display =
                "none";

            const fallback =
                document.createElement("div");

            fallback.innerHTML =
                '<i class="fa-solid fa-user"></i>';

            fallback.style.cssText = `
                width: 100%;
                height: 100%;
                display: grid;
                place-items: center;
                color: #35cfff;
                font-size: 90px;
            `;

            profileImage.parentElement
                .appendChild(fallback);

        }
    );

}


/* ==========================================
   SMOOTH SCROLL
========================================== */

document
    .querySelectorAll('a[href^="#"]')
    .forEach(anchor => {

        anchor.addEventListener(
            "click",
            function (event) {

                const targetId =
                    this.getAttribute("href");

                if (
                    targetId === "#" ||
                    targetId.length <= 1
                ) {
                    return;
                }

                const target =
                    document.querySelector(
                        targetId
                    );

                if (target) {

                    event.preventDefault();

                    target.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });

                }

            }
        );

    });


/* ==========================================
   BUTTON RIPPLE EFFECT
========================================== */

document
    .querySelectorAll(
        ".btn, .connect-btn, .github-btn"
    )
    .forEach(button => {

        button.addEventListener(
            "click",
            function (event) {

                const ripple =
                    document.createElement("span");

                const rect =
                    button.getBoundingClientRect();

                const size =
                    Math.max(
                        rect.width,
                        rect.height
                    );

                const x =
                    event.clientX -
                    rect.left -
                    size / 2;

                const y =
                    event.clientY -
                    rect.top -
                    size / 2;

                ripple.style.cssText = `
                    position: absolute;
                    width: ${size}px;
                    height: ${size}px;
                    left: ${x}px;
                    top: ${y}px;
                    background: rgba(255,255,255,0.25);
                    border-radius: 50%;
                    transform: scale(0);
                    pointer-events: none;
                    animation: rippleAnimation 0.6s ease-out;
                `;

                button.style.position =
                    "relative";

                button.style.overflow =
                    "hidden";

                button.appendChild(ripple);

                setTimeout(() => {
                    ripple.remove();
                }, 600);

            }
        );

    });


/* ==========================================
   ADD RIPPLE CSS
========================================== */

const rippleStyle =
    document.createElement("style");

rippleStyle.textContent = `

    @keyframes rippleAnimation {

        0% {
            transform: scale(0);
            opacity: 1;
        }

        100% {
            transform: scale(2);
            opacity: 0;
        }

    }

`;

document.head.appendChild(
    rippleStyle
);


/* ==========================================
   PREVENT EMPTY LINKS
========================================== */

document
    .querySelectorAll('a[href="#"]')
    .forEach(link => {

        link.addEventListener(
            "click",
            event => {
                event.preventDefault();
            }
        );

    });


/* ==========================================
   PAGE LOAD
========================================== */

window.addEventListener(
    "load",
    () => {

        document.body.classList.add(
            "page-loaded"
        );

    }
);