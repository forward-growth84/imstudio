/* ==========================================================
   1. MENU BURGER (mobile)
   Ouvre et ferme le menu quand on clique sur le bouton burger.
   ========================================================== */
const burger = document.getElementById("burger");
const navLinks = document.getElementById("nav-links");

burger.addEventListener("click", function () {
    const ouvert = navLinks.classList.toggle("open");
    burger.classList.toggle("active", ouvert);
    burger.setAttribute("aria-expanded", ouvert);
});

/* ==========================================================
   2. DÉFILEMENT FLUIDE (smooth scroll)
   Quand on clique sur un lien du menu (ou un bouton avec un "#"),
   la page glisse doucement jusqu'à la section.
   Le menu mobile se referme automatiquement après le clic.
   ========================================================== */
const liensInternes = document.querySelectorAll('a[href^="#"]');

liensInternes.forEach(function (lien) {
    lien.addEventListener("click", function (event) {
        const cible = lien.getAttribute("href");

        // Ignore les liens vides comme href="#" (boutons "Voir le projet")
        if (cible === "#") {
            event.preventDefault();
            return;
        }

        const section = document.querySelector(cible);
        if (!section) return;

        event.preventDefault();

        // Hauteur de la barre fixe, pour ne pas cacher le titre de la section
        const hauteurMenu = document.getElementById("navbar").offsetHeight;
        const position = section.getBoundingClientRect().top + window.scrollY - hauteurMenu;

        window.scrollTo({ top: position, behavior: "smooth" });

        // Referme le menu burger
        navLinks.classList.remove("open");
        burger.classList.remove("active");
        burger.setAttribute("aria-expanded", "false");
    });
});

/* ==========================================================
   3. FORMULAIRE DE CONTACT : VALIDATION + CONFIRMATION
   Vérifie les champs et affiche un message de confirmation.

   IMPORTANT : ce formulaire n'envoie PAS encore d'email réel.
   Pour recevoir les messages, tu peux utiliser un service gratuit
   comme Formspree (https://formspree.io) ou EmailJS, puis
   envoyer les données à l'endroit indiqué plus bas.
   ========================================================== */
const formulaire = document.getElementById("contact-form");
const messageSucces = document.getElementById("form-success");

// Affiche ou efface une erreur sous un champ
function afficherErreur(idChamp, texte) {
    const champ = document.getElementById(idChamp);
    const zoneErreur = document.getElementById("erreur-" + idChamp);
    zoneErreur.textContent = texte;
    champ.parentElement.classList.toggle("invalid", texte !== "");
}

formulaire.addEventListener("submit", function (event) {
    event.preventDefault();
    messageSucces.textContent = "";

    const nom = document.getElementById("nom").value.trim();
    const email = document.getElementById("email").value.trim();
    const projet = document.getElementById("projet").value;
    const message = document.getElementById("message").value.trim();

    let valide = true;

    // Vérification du nom
    if (nom.length < 2) {
        afficherErreur("nom", "Merci d'entrer votre nom.");
        valide = false;
    } else {
        afficherErreur("nom", "");
    }

    // Vérification de l'email (format simple)
    const formatEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formatEmail.test(email)) {
        afficherErreur("email", "Merci d'entrer une adresse email valide.");
        valide = false;
    } else {
        afficherErreur("email", "");
    }

    // Vérification du type de projet
    if (projet === "") {
        afficherErreur("projet", "Merci de choisir un type de projet.");
        valide = false;
    } else {
        afficherErreur("projet", "");
    }

    // Vérification du message
    if (message.length < 10) {
        afficherErreur("message", "Votre message doit faire au moins 10 caractères.");
        valide = false;
    } else {
        afficherErreur("message", "");
    }

    // Si tout est bon : confirmation
    if (valide) {
        /* ICI : tu pourras envoyer les données à Formspree / EmailJS.
           Les infos sont dans les variables : nom, email, projet, message */

        messageSucces.textContent = "Merci " + nom + " ! Votre message a bien été pris en compte, je vous réponds très vite.";
        formulaire.reset();
    }
});
