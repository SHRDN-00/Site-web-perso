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

const themeToggle = document.getElementById("theme-toggle");
if (localStorage.getItem("theme-default-set") !== "true") {
    localStorage.setItem("theme", "dark");
    localStorage.setItem("theme-default-set", "true");
}
document.body.dataset.theme = localStorage.getItem("theme") === "light" ? "light" : "dark";

if (themeToggle) {
    function updateThemeButton() {
        const lightMode = document.body.dataset.theme === "light";
        themeToggle.setAttribute("aria-pressed", lightMode);
        themeToggle.setAttribute("aria-label", lightMode ? "Switch to dark mode" : "Switch to light mode");
    }
    updateThemeButton();
    themeToggle.addEventListener("click", function () {
        document.body.dataset.theme = document.body.dataset.theme === "light" ? "dark" : "light";
        localStorage.setItem("theme", document.body.dataset.theme);
        updateThemeButton();
    });
}
