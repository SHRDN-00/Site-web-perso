let user = prompt("Quel est ton nom ?");

// Nom par défaut si la personne annule ou laisse vide
if (!user || user.trim() === "") {
    user = "User";
}
const introduction = document.getElementById("introduction");

// Afficher le message
if (introduction) {
    introduction.innerText = "Hello, " + user + " ! ";
}