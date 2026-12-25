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

const settingsToggle = document.getElementById("settings-toggle");
const settingsPanel = document.getElementById("settings-panel");
if (settingsToggle && settingsPanel) {
    let settingsCloseTimer;
    function setSettingsOpen(open) {
        clearTimeout(settingsCloseTimer);
        settingsToggle.setAttribute("aria-expanded", String(open));
        settingsToggle.setAttribute("aria-label", open ? "Close settings" : "Open settings");
        if (open) {
            settingsPanel.hidden = false;
            requestAnimationFrame(() => settingsPanel.classList.add("is-open"));
        } else {
            settingsPanel.classList.remove("is-open");
            settingsCloseTimer = setTimeout(() => { settingsPanel.hidden = true; }, 170);
        }
    }
    settingsToggle.addEventListener("click", function () {
        setSettingsOpen(settingsPanel.hidden);
    });
    document.addEventListener("click", function (event) {
        if (!event.target.closest("#settings")) setSettingsOpen(false);
    });
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && !settingsPanel.hidden) {
            setSettingsOpen(false);
            settingsToggle.focus();
        }
    });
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

const languageSelect = document.getElementById("language-select");
const siteText = {
    en: {
        nav: ["Home", "About me", "My tests", "My CV"], settings: "Settings", appearance: "Appearance", language: "Language", contact: "Contact Me", email: "✉ Email Me", phone: "☎ Phone Me",
        home: ["Hello, I'm Ewan Tomkinson.", "Welcome to my personal website.", "I was born in Geneva on 21 December 2010.", "I completed my primary education and lower secondary education in France (Cycle d'orientation / Secondaire).", "I then moved to Switzerland for my 11th year, where I completed my compulsory education.", "I am currently studying at ETML in a pre-apprenticeship programme.", "If you want to discover my school results and progress, you can find more information in My Tests."],
        about: ["About Me", "Here is a little about me", "I was born in Lancy, near Geneva. I spent my early childhood in Grange-Canal. When I was five, I moved to Gaillard, France, where I went to school through collège.", "Later, I returned to Switzerland and completed my 11th school year. I now study at ETML. Living and studying in France and Switzerland has let me experience different places and school environments.", "Outside school, I enjoy watching football. My favorite teams are Galatasaray and Servette. I also like badminton and plan to start judo. I’m interested in history and enjoy learning about events and periods from the past.", "I enjoy listening to Shardàna, Joost, and Al-Walid. I also like playing Apex Legends and World Conqueror."],
        tests: ["My Tests", "Here are my tests from ETML", "Stage 1 — IT", "IT internship report.", "Stage 2 — Electronics", "Electronics internship report.", "Stage 3 — IT", "IT internship report."], cv: ["My CV", "Download my CV"]
    },
    fr: {
        nav: ["Accueil", "À propos", "Mes tests", "Mon CV"], settings: "Paramètres", appearance: "Apparence", language: "Langue", contact: "Me contacter", email: "✉ M’envoyer un e-mail", phone: "☎ M’appeler",
        home: ["Bonjour, je suis Ewan Tomkinson.", "Bienvenue sur mon site personnel.", "Je suis né à Genève le 21 décembre 2010.", "J’ai fait mes études primaires et le début du secondaire en France (cycle d’orientation / secondaire).", "J’ai ensuite déménagé en Suisse pour ma 11e année, où j’ai terminé ma scolarité obligatoire.", "J’étudie actuellement à l’ETML dans un programme de préapprentissage.", "Pour découvrir mes résultats scolaires et ma progression, tu trouveras plus d’informations dans Mes tests."],
        about: ["À propos de moi", "Voici quelques informations sur moi", "Je suis né à Lancy, près de Genève. J’ai passé ma petite enfance à Grange-Canal. À cinq ans, j’ai déménagé à Gaillard, en France, où j’ai été à l’école jusqu’au collège.", "Plus tard, je suis retourné en Suisse et j’ai terminé ma 11e année scolaire. J’étudie maintenant à l’ETML. Vivre et étudier en France et en Suisse m’a permis de découvrir différents lieux et environnements scolaires.", "En dehors de l’école, j’aime regarder le football. Mes équipes préférées sont Galatasaray et Servette. J’aime aussi le badminton et je prévois de commencer le judo. Je m’intéresse à l’histoire et j’aime découvrir les événements et les périodes du passé.", "J’aime écouter Shardàna, Joost et Al-Walid. J’aime aussi jouer à Apex Legends et à World Conqueror."],
        tests: ["Mes tests", "Voici mes tests de l’ETML", "Stage 1 — Informatique", "Rapport de stage en informatique.", "Stage 2 — Électronique", "Rapport de stage en électronique.", "Stage 3 — Informatique", "Rapport de stage en informatique."], cv: ["Mon CV", "Télécharger mon CV"]
    }
};

function linkify(value, code, page, index) {
    const links = page === "home" ? [
        { 0: ["Genève", "Geneva", "https://en.wikipedia.org/wiki/Canton_of_Geneva"] },
        {}, {},
        { 3: ["ETML", "ETML", "https://fr.wikipedia.org/wiki/École_technique_des_métiers_de_Lausanne"] },
        { 4: [code === "fr" ? "Mes tests" : "My Tests", code === "fr" ? "Mes tests" : "My Tests", "pages/tests.html"] }
    ][index] : [
        { 0: ["Lancy", "Lancy", "https://en.wikipedia.org/wiki/Lancy"], 1: ["Genève", "Geneva", "https://en.wikipedia.org/wiki/Canton_of_Geneva"], 2: ["Grange-Canal", "Grange-Canal", "https://noms-geographiques.app.ge.ch/voie/geneve/chemin-de-grange-canal"], 3: ["Gaillard", "Gaillard", "https://fr.wikipedia.org/wiki/Gaillard_(Haute-Savoie)"] },
        {},
        { 0: ["Galatasaray", "Galatasaray", "https://fr.wikipedia.org/wiki/Galatasaray_SK_(football)"], 1: ["Servette", "Servette", "https://fr.wikipedia.org/wiki/Servette_FC"] },
        { 0: ["Shardàna", "Shardàna", "https://music.apple.com/us/artist/shard%C3%A0na/1586186893"], 1: ["Joost", "Joost", "https://music.apple.com/us/artist/joost/552802540"], 2: ["Al-Walid", "Al-Walid", "https://music.apple.com/us/artist/al-walid/1748657050"], 3: ["Apex Legends", "Apex Legends", "https://fr.wikipedia.org/wiki/Apex_Legends"], 4: ["World Conqueror", "World Conqueror", "https://en.wikipedia.org/wiki/World_Conqueror_4"] }
    ][index];
    let html = value;
    for (const [label, original, url] of Object.values(links)) {
        const position = html.indexOf(label);
        if (position !== -1) html = html.slice(0, position) + `<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>` + html.slice(position + label.length);
    }
    return html;
}

function applyLanguage(code) {
    const text = siteText[code];
    document.documentElement.lang = code;
    document.querySelectorAll("#navigation a").forEach((el, i) => el.textContent = text.nav[i]);
    document.querySelector("#settings-panel h2").textContent = text.settings;
    document.querySelector("#settings-panel").setAttribute("aria-label", text.settings);
    document.getElementById("appearance-label").textContent = text.appearance;
    document.querySelector("label[for='language-select']").textContent = text.language;
    const contact = document.querySelector("#contact-box");
    contact.querySelector("p").textContent = text.contact;
    contact.querySelector("a[href^=mailto]").textContent = text.email;
    contact.querySelector("a[href^=tel]").textContent = text.phone;
    const page = location.pathname.endsWith("about.html") ? "about" : location.pathname.endsWith("tests.html") ? "tests" : location.pathname.endsWith("cv.html") ? "cv" : "home";
    if (page === "home") {
        document.querySelector("#intro h1").textContent = text.home[0];
        document.querySelector("#intro h2").textContent = text.home[1];
        document.querySelectorAll("#intro p").forEach((el, i) => el.innerHTML = linkify(text.home[i + 2], code, "home", i));
    } else if (page === "about") {
        document.querySelector("#intro h1").textContent = text.about[0];
        document.querySelector("#intro h2").textContent = text.about[1];
        document.querySelectorAll("#intro p").forEach((el, i) => el.innerHTML = linkify(text.about[i + 2], code, "about", i));
    } else if (page === "tests") {
        document.querySelector("#intro h1").textContent = text.tests[0];
        document.querySelector("#intro h2").textContent = text.tests[1];
        document.querySelectorAll("#test-grid h3").forEach((el, i) => el.textContent = text.tests[2 + i * 2]);
        document.querySelectorAll("#test-grid > div > p").forEach((el, i) => el.textContent = text.tests[3 + i * 2]);
        document.querySelectorAll("#test-grid a[download]").forEach(el => el.textContent = code === "fr" ? "Télécharger" : "Download");
        document.querySelectorAll("#test-grid a[target='_blank']").forEach(el => el.textContent = code === "fr" ? "Ouvrir" : "Open");
    } else {
        document.getElementById("cv-title").textContent = text.cv[0];
        document.getElementById("cv-download").textContent = text.cv[1];
        document.querySelector(".cv-image").alt = text.cv[0];
    }
    languageSelect.value = code;
}

const savedLanguage = localStorage.getItem("site-language") === "fr" ? "fr" : "en";
languageSelect.addEventListener("change", () => {
    localStorage.setItem("site-language", languageSelect.value);
    applyLanguage(languageSelect.value);
});
applyLanguage(savedLanguage);
