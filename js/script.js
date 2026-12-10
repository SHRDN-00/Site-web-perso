let user = localStorage.getItem("user");

// Si aucun nom n'est enregistré, on le demande (une seule fois)
if (!user) {
    user = prompt("Quel est ton nom ?");

    if (user && user.trim() !== "") {
        // On sauvegarde le nom pour les prochaines visites
        localStorage.setItem("user", user.trim());
        user = user.trim();
    } else {
        // Nom par défaut, non sauvegardé : la question sera reposée la prochaine fois
        user = "User";
    }
}

const introduction = document.getElementById("introduction");

// Afficher le message
if (introduction) {
    introduction.innerText = "Hello, " + user + " ! ";
}