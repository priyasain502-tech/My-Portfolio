/* =========================================================
   PRIYA SAIN PORTFOLIO
   MAIN JAVASCRIPT
========================================================= */


/* =========================================================
   DOM ELEMENTS
========================================================= */

const loader =
    document.querySelector(".loader");

const header =
    document.querySelector(".header");

const menuBtn =
    document.getElementById("menuBtn");

const navLinks =
    document.querySelector(".nav-links");

const navItems =
    document.querySelectorAll(".nav-links a");

const backTop =
    document.getElementById("backTop");

const contactForm =
    document.getElementById("contactForm");

const projectsGrid =
    document.getElementById("projectsGrid");


/* =========================================================
   PAGE LOADER
========================================================= */

window.addEventListener("load", () => {

    setTimeout(() => {

        if (loader) {

            loader.classList.add("hide");

        }

    }, 500);

});


/* =========================================================
   MOBILE MENU
========================================================= */

if (menuBtn && navLinks) {

    menuBtn.addEventListener("click", () => {

        navLinks.classList.toggle("open");


        const icon =
            menuBtn.querySelector("i");


        if (
            navLinks.classList.contains("open")
        ) {

            icon.classList.remove(
                "fa-bars"
            );

            icon.classList.add(
                "fa-xmark"
            );

        } else {

            icon.classList.remove(
                "fa-xmark"
            );

            icon.classList.add(
                "fa-bars"
            );

        }

    });

}


/* =========================================================
   CLOSE MOBILE MENU
========================================================= */

navItems.forEach((link) => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("open");


        const icon =
            menuBtn.querySelector("i");


        icon.classList.remove(
            "fa-xmark"
        );

        icon.classList.add(
            "fa-bars"
        );

    });

});


/* =========================================================
   HEADER ON SCROLL
========================================================= */

window.addEventListener("scroll", () => {

    if (!header) return;


    if (window.scrollY > 50) {

        header.classList.add(
            "scrolled"
        );

    } else {

        header.classList.remove(
            "scrolled"
        );

    }

});


/* =========================================================
   ACTIVE NAVIGATION
========================================================= */

const sections =
    document.querySelectorAll(
        "section[id]"
    );


function updateActiveNav() {

    const scrollPosition =
        window.scrollY + 180;


    sections.forEach((section) => {


        const sectionTop =
            section.offsetTop;


        const sectionHeight =
            section.offsetHeight;


        const sectionId =
            section.getAttribute("id");


        if (
            scrollPosition >= sectionTop &&
            scrollPosition <
            sectionTop + sectionHeight
        ) {


            navItems.forEach((item) => {

                item.classList.remove(
                    "active"
                );


                if (
                    item.getAttribute(
                        "href"
                    ) === `#${sectionId}`
                ) {

                    item.classList.add(
                        "active"
                    );

                }

            });

        }

    });

}


window.addEventListener(
    "scroll",
    updateActiveNav
);


updateActiveNav();


/* =========================================================
   BACK TO TOP
========================================================= */

window.addEventListener("scroll", () => {

    if (!backTop) return;


    if (window.scrollY > 500) {

        backTop.classList.add(
            "show"
        );

    } else {

        backTop.classList.remove(
            "show"
        );

    }

});


if (backTop) {

    backTop.addEventListener(
        "click",
        () => {

            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

        }
    );

}


/* =========================================================
   DYNAMIC PROJECTS
========================================================= */

function renderProjects() {


    if (!projectsGrid) return;


    projectsGrid.innerHTML = "";


    projects.forEach((project) => {


        const article =
            document.createElement(
                "article"
            );


        article.className =
            "project-card";


        if (project.featured) {

            article.classList.add(
                "large-project"
            );

        }


        /* =================================================
           TECHNOLOGIES
        ================================================= */

        const technologies =
            project.technologies
                .map((technology) => {

                    return `
                        <span>
                            ${technology}
                        </span>
                    `;

                })
                .join("");


        /* =================================================
           LIVE BUTTON
        ================================================= */

        let liveButton = "";


        if (
            project.liveLink &&
            project.liveLink !== "#"
        ) {

            liveButton = `

                <a
                    href="${project.liveLink}"
                    class="project-action"
                    target="_blank"
                    rel="noopener noreferrer">

                    Live Website

                    <i
                        class="fa-solid fa-arrow-up-right-from-square">
                    </i>

                </a>

            `;

        }


        /* =================================================
           GITHUB BUTTON
        ================================================= */

        let githubButton = "";


        if (
            project.githubLink &&
            project.githubLink !== "#"
        ) {

            githubButton = `

                <a
                    href="${project.githubLink}"
                    class="project-action github-action"
                    target="_blank"
                    rel="noopener noreferrer">

                    GitHub

                    <i
                        class="fa-brands fa-github">
                    </i>

                </a>

            `;

        }


        /* =================================================
           PROJECT CARD
        ================================================= */

        article.innerHTML = `

            <div class="project-image">

                <img
                    src="${project.image}"
                    alt="${project.title} Website"
                    loading="lazy"
                >


                <div class="project-overlay">


                    <div class="project-actions">

                        ${liveButton}

                        ${githubButton}

                    </div>


                </div>


            </div>



            <div class="project-info">


                <div>

                    <span>
                        ${project.category}
                    </span>


                    <h3>
                        ${project.title}
                    </h3>


                    <p>
                        ${project.description}
                    </p>


                </div>



                <div class="tech-tags">

                    ${technologies}

                </div>


            </div>

        `;


        projectsGrid.appendChild(
            article
        );


    });


}


/* Render projects */

renderProjects();


/* =========================================================
   REVEAL ANIMATION
========================================================= */

const revealElements =
    document.querySelectorAll(

        ".section-heading, " +
        ".about-card, " +
        ".about-content, " +
        ".skill-card, " +
        ".project-card, " +
        ".timeline-item, " +
        ".service-card, " +
        ".contact-item, " +
        ".contact-form, " +
        ".cta-box"

    );


revealElements.forEach(
    (element) => {

        element.style.opacity = "0";

        element.style.transform =
            "translateY(35px)";

        element.style.transition =
            "opacity 0.7s ease, " +
            "transform 0.7s ease";

    }
);


const observer =
    new IntersectionObserver(

        (entries) => {


            entries.forEach(
                (entry) => {


                    if (
                        entry.isIntersecting
                    ) {


                        entry.target.style.opacity =
                            "1";


                        entry.target.style.transform =
                            "translateY(0)";


                        observer.unobserve(
                            entry.target
                        );


                    }

                }
            );


        },

        {
            threshold: 0.12
        }

    );


revealElements.forEach(
    (element) => {

        observer.observe(
            element
        );

    }
);


/* =========================================================
   STAGGER EFFECTS
========================================================= */

document
    .querySelectorAll(".skill-card")
    .forEach((card, index) => {

        card.style.transitionDelay =
            `${index * 0.05}s`;

    });


document
    .querySelectorAll(".project-card")
    .forEach((card, index) => {

        card.style.transitionDelay =
            `${index * 0.06}s`;

    });


document
    .querySelectorAll(".service-card")
    .forEach((card, index) => {

        card.style.transitionDelay =
            `${index * 0.07}s`;

    });


/* =========================================================
   CONTACT FORM → WHATSAPP
========================================================= */

if (contactForm) {


    contactForm.addEventListener(
        "submit",
        function (event) {


            event.preventDefault();


            /* =============================================
               GET VALUES
            ============================================= */

            const name =
                contactForm
                    .querySelector(
                        '[name="name"]'
                    )
                    .value
                    .trim();


            const email =
                contactForm
                    .querySelector(
                        '[name="email"]'
                    )
                    .value
                    .trim();


            const subject =
                contactForm
                    .querySelector(
                        '[name="subject"]'
                    )
                    .value
                    .trim();


            const message =
                contactForm
                    .querySelector(
                        '[name="message"]'
                    )
                    .value
                    .trim();



            /* =============================================
               VALIDATION
            ============================================= */

            if (
                !name ||
                !email ||
                !subject ||
                !message
            ) {

                showToast(
                    "Please fill in all fields."
                );

                return;

            }


            if (
                !isValidEmail(email)
            ) {

                showToast(
                    "Please enter a valid email address."
                );

                return;

            }



            /* =============================================
               WHATSAPP NUMBER
            ============================================= */

            const whatsappNumber =
                "917014529419";



            /* =============================================
               MESSAGE
            ============================================= */

            const whatsappMessage =

`Hello Priya,

I have a message from your portfolio website.

Name: ${name}

Email: ${email}

Subject: ${subject}

Message:
${message}

Thank you.`;



            /* =============================================
               WHATSAPP URL
            ============================================= */

            const whatsappURL =
                `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                    whatsappMessage
                )}`;



            /* =============================================
               OPEN WHATSAPP
            ============================================= */

            window.open(
                whatsappURL,
                "_blank"
            );



            /* =============================================
               RESET FORM
            ============================================= */

            contactForm.reset();


            showToast(
                "Opening WhatsApp..."
            );


        }
    );

}


/* =========================================================
   EMAIL VALIDATION
========================================================= */

function isValidEmail(email) {

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    return emailPattern.test(
        email
    );

}


/* =========================================================
   TOAST MESSAGE
========================================================= */

function showToast(message) {


    const oldToast =
        document.querySelector(
            ".toast"
        );


    if (oldToast) {

        oldToast.remove();

    }


    const toast =
        document.createElement(
            "div"
        );


    toast.className =
        "toast";


    toast.innerHTML = `

        <div class="toast-icon">

            <i class="fa-solid fa-check"></i>

        </div>

        <span>
            ${message}
        </span>

    `;


    document.body.appendChild(
        toast
    );


    setTimeout(() => {

        toast.classList.add(
            "show"
        );

    }, 50);


    setTimeout(() => {

        toast.classList.remove(
            "show"
        );


        setTimeout(() => {

            toast.remove();

        }, 300);


    }, 3500);

}


/* =========================================================
   TOAST CSS
========================================================= */

const toastStyle =
    document.createElement(
        "style"
    );


toastStyle.textContent = `

    .toast {

        position: fixed;

        right: 25px;

        bottom: 25px;

        z-index: 99999;

        display: flex;

        align-items: center;

        gap: 12px;

        max-width: 360px;

        padding: 14px 18px;

        background: #181818;

        border:
            1px solid
            rgba(200, 169, 107, 0.35);

        color: #f4eee3;

        font-size: 13px;

        border-radius: 5px;

        box-shadow:
            0 15px 40px
            rgba(0,0,0,0.35);

        opacity: 0;

        transform:
            translateY(20px);

        transition:
            opacity 0.3s ease,
            transform 0.3s ease;

    }


    .toast.show {

        opacity: 1;

        transform:
            translateY(0);

    }


    .toast-icon {

        width: 30px;

        height: 30px;

        flex-shrink: 0;

        display: grid;

        place-items: center;

        background: #c8a96b;

        color: #111;

        border-radius: 50%;

        font-size: 12px;

    }


    @media(max-width: 500px) {

        .toast {

            right: 15px;

            left: 15px;

            bottom: 15px;

            max-width: none;

        }

    }

`;


document.head.appendChild(
    toastStyle
);


/* =========================================================
   ESCAPE KEY
========================================================= */

document.addEventListener(
    "keydown",
    (event) => {


        if (
            event.key === "Escape"
        ) {


            navLinks.classList.remove(
                "open"
            );


            const icon =
                menuBtn.querySelector(
                    "i"
                );


            icon.classList.remove(
                "fa-xmark"
            );


            icon.classList.add(
                "fa-bars"
            );


        }

    }
);


/* =========================================================
   CONSOLE
========================================================= */

console.log(
    "%c Priya Sain Portfolio ",
    "background:#c8a96b;color:#111;padding:8px 12px;font-weight:bold;"
);


console.log(
    "Designed & developed by Priya Sain."
);