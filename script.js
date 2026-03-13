const logo = document.getElementById("logo");
const modal = document.getElementById("modal-resumo");
const modalFechar = document.getElementById("modal-fechar");
const modalLinkCompleto = document.getElementById("modal-link-completo");
const menuLinks = document.querySelectorAll(".menu a");

if (modal && modalLinkCompleto && menuLinks.length > 0) {
    menuLinks.forEach((link) => {
        link.addEventListener("click", (event) => {
            event.preventDefault();
            modal.classList.remove("hidden");
            modalLinkCompleto.href = link.href;
        });
    });
}

if (modalFechar && modal) {
    modalFechar.addEventListener("click", () => {
        modal.classList.add("hidden");
    });
}

if (modal) {
    modal.addEventListener("click", (event) => {
        if (event.target === modal) {
            modal.classList.add("hidden");
        }
    });
}

if (logo) {
    logo.addEventListener("mouseenter", () => {
        logo.style.transform = "scale(1.05)";
        logo.style.transition = "transform 0.2s ease-out";
    });

    logo.addEventListener("mouseleave", () => {
        logo.style.transform = "scale(1)";
    });
}