// sessionStorage : le nom est gardé jusqu'à la fermeture de l'onglet
let user = sessionStorage.getItem("user");

// Si aucun nom n'est enregistré pour cette session, on le demande
if (!user) {
    const reponse = prompt("Quel est ton nom ?");

    if (reponse && reponse.trim() !== "") {
        user = reponse.trim();
        // Sauvegardé uniquement pour cette session
        sessionStorage.setItem("user", user);
    } else {
        // Nom par défaut, non sauvegardé : la question sera reposée au prochain chargement
        user = "User";
    }
}

const introduction = document.getElementById("introduction");

// Afficher le message
if (introduction) {
    introduction.innerText = "Welcome, " + user + " ! ";
}

const emailLink = document.getElementById("email-link");
if (emailLink) {
    emailLink.href = "mailto:" + emailLink.dataset.name + "@" + emailLink.dataset.domain;
}

const phoneLink = document.getElementById("phone-link");
if (phoneLink) {
    phoneLink.href = "tel:" + phoneLink.dataset.country + phoneLink.dataset.number;
}
