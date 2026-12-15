let user = sessionStorage.getItem("user");

if (!user) {
    const answer = prompt("What is your name?");
    user = answer && answer.trim() ? answer.trim() : "User";
    sessionStorage.setItem("user", user);
}

const introduction = document.getElementById("introduction");

if (introduction) {
    introduction.textContent = "Welcome, " + user + "!";
}
