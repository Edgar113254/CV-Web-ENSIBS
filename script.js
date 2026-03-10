document.addEventListener("DOMContentLoaded", () => {
    const btnContact = document.getElementById("btn-contact");
    const contactInfo = document.getElementById("contact-info");

    if (btnContact) {
        btnContact.addEventListener("click", () => {
            contactInfo.innerHTML = "Téléphone : 07 66 49 35 71 <br> Email : edgar.calvez71@gmail.com";
            btnContact.style.display = "none";
        });
    }

    const imagesProjets = document.querySelectorAll(".project-img");
    imagesProjets.forEach(image => {
        image.addEventListener("click", () => {
            const description = image.nextElementSibling;
            description.classList.toggle("show");
        });
    });

    const btnEcole = document.getElementById("btn-ecole");
    if (btnEcole) {
        btnEcole.addEventListener("click", () => {
            window.open("https://www-ensibs.univ-ubs.fr/fr/index.html", "_blank");
        });
    }

    const footerDate = document.getElementById("footer-date");
    if (footerDate) {
        const dateActuelle = new Date().toLocaleDateString('fr-FR', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        footerDate.textContent = "Dernière mise à jour le " + dateActuelle;
    }
});