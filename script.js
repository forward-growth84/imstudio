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
   3. FORMULAIRE DE CONTACT : VALIDATION + ENVOI FORMSPREE
   Vérifie les champs, envoie les données via Formspree et
   affiche un message de confirmation ou d'erreur.
   ========================================================== */
const FORMSPREE_URL = "https://formspree.io/f/xvkraawp";

const formulaire = document.getElementById("contact-form");
const messageSucces = document.getElementById("form-success");

// Affiche ou efface une erreur sous un champ
function afficherErreur(idChamp, texte) {
    const champ = document.getElementById(idChamp);
    const zoneErreur = document.getElementById("erreur-" + idChamp);
    zoneErreur.textContent = texte;
    champ.parentElement.classList.toggle("invalid", texte !== "");
}

if (formulaire) {
    formulaire.addEventListener("submit", function (event) {
        event.preventDefault();
        messageSucces.textContent = "";
        messageSucces.classList.remove("is-error");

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

        // Si tout est valide : envoi vers Formspree
        if (valide) {
            const bouton = formulaire.querySelector('button[type="submit"]');
            const texteBoutonInitial = bouton.textContent;

            bouton.disabled = true;
            bouton.textContent = "Envoi en cours...";

            fetch(FORMSPREE_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify({
                    nom: nom,
                    email: email,
                    projet: projet,
                    message: message
                })
            })
            .then(function (reponse) {
                if (reponse.ok) {
                    messageSucces.textContent = "Merci " + nom + " ! Votre message a bien été envoyé, je vous réponds très vite.";
                    formulaire.reset();
                } else {
                    messageSucces.classList.add("is-error");
                    messageSucces.textContent = "Oups, un problème est survenu lors de l'envoi. Vous pouvez aussi me contacter directement.";
                }
            })
            .catch(function () {
                messageSucces.classList.add("is-error");
                messageSucces.textContent = "Erreur de connexion. Réessayez ou passez par le contact direct.";
            })
            .finally(function () {
                bouton.disabled = false;
                bouton.textContent = texteBoutonInitial;
            });
        }
    });
}
