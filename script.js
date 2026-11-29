
/* ==============================
   NEXUS CYBER - JAVASCRIPT
============================== */

const terminal = document.getElementById("terminal");
const input = document.getElementById("command");
const button = document.getElementById("run-button");

// Afficher du texte dans le terminal
function print(text, type = "") {
    const line = document.createElement("p");

    line.textContent = text;

    if (type) {
        line.classList.add(type);
    }

    terminal.appendChild(line);

    terminal.scrollTop = terminal.scrollHeight;
}

// Ajouter un délai entre les messages
function wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Fonction principale
async function execute() {

    const cmd = input.value.trim().toLowerCase();

    if (!cmd) return;

    print("root@nexus:~$ " + cmd);

    input.value = "";

    switch (cmd) {

        // HELP
        case "help":

            print("===== NEXUS COMMANDS =====", "highlight");
            print("help      - Show commands");
            print("about     - About NEXUS");
            print("status    - System status");
            print("scan      - Simulated security scan");
            print("matrix    - Matrix effect");
            print("mission   - Start a CTF mission");
            print("clear     - Clear terminal");
            print("date      - Display current date");

            break;

        // ABOUT
        case "about":

            print("NEXUS CYBER TERMINAL v2.0");
            print("Created with HTML, CSS and JavaScript.");
            print("Educational cybersecurity simulator.");

            break;

        // STATUS
        case "status":

            print("SYSTEM: ONLINE");
            print("ENVIRONMENT: LOCAL");
            print("SECURITY: SIMULATION");
            print("NETWORK: NOT CONNECTED");
            print("STATUS: OPERATIONAL");

            break;

        // SCAN SIMULATION
        case "scan":

            print("Initializing simulated scan...");

            await wait(700);
            print("[OK] Training environment loaded.");

            await wait(700);
            print("[OK] Local interface checked.");

            await wait(700);
            print("[OK] Simulation completed.");

            print("No external systems accessed.");

            break;

        // MATRIX
        case "matrix":

            print("Initializing MATRIX...");
            print("01001110 01000101 01011000 01010101 01010011");
            print("01001000 01000001 01000011 01001011");
            print("WELCOME TO NEXUS.");

            break;

        // MISSION
        case "mission":

            print("===== CTF MISSION =====", "highlight");
            print("Find the secret code.");
            print("Hint: It is the name of this project followed by 2026.");
            print("Type: answer TON_CODE");

            break;

        // ANSWER
        case "answer nexus2026":

            print("ACCESS GRANTED!");
            print("MISSION COMPLETED!");
            print("Congratulations, hacker!");

            break;

        // DATE
        case "date":

            print(new Date().toLocaleString("fr-FR"));

            break;

        // CLEAR
        case "clear":

            terminal.innerHTML = "";

            break;

        // UNKNOWN COMMAND
        default:

            if (cmd.startsWith("answer ")) {
                print("Incorrect code. Try again!", "error");
            } else {
                print("Unknown command. Type help.", "error");
            }

    }

}

// Bouton RUN
button.addEventListener("click", execute);

// Touche ENTER
input.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        execute();
    }

});

// Message de bienvenue
input.focus();

/* NEXUS PASSWORD GENERATOR */

const slider = document.getElementById("password-length");
const lengthDisplay = document.getElementById("length-value");
const output = document.getElementById("password-output");
const generateBtn = document.getElementById("generate-password");
const copyBtn = document.getElementById("copy-password");
const message = document.getElementById("password-message");
const strength = document.getElementById("strength-text");
const strengthBar = document.getElementById("strength-fill");

// Mise à jour de la longueur
slider.addEventListener("input", () => {
    lengthDisplay.textContent = slider.value;
});

// Générer un mot de passe
generateBtn.addEventListener("click", () => {

    const groups = [];

    if (document.getElementById("uppercase").checked)
        groups.push("ABCDEFGHIJKLMNOPQRSTUVWXYZ");

    if (document.getElementById("lowercase").checked)
        groups.push("abcdefghijklmnopqrstuvwxyz");

    if (document.getElementById("numbers").checked)
        groups.push("0123456789");

    if (document.getElementById("symbols").checked)
        groups.push("!@#$%&*+-_?");

    if (groups.length === 0) {
        message.textContent = "ERROR: Select a character type!";
        return;
    }

    const length = Number(slider.value);
    const all = groups.join("");
    const chars = [];

    function random(max) {
        const array = new Uint32Array(1);
        const limit = Math.floor(4294967296 / max) * max;

        do {
            crypto.getRandomValues(array);
        } while (array[0] >= limit);

        return array[0] % max;
    }

    // Un caractère de chaque catégorie
    groups.forEach(group => {
        chars.push(group[random(group.length)]);
    });

    // Compléter le mot de passe
    while (chars.length < length) {
        chars.push(all[random(all.length)]);
    }

    // Mélanger
    for (let i = chars.length - 1; i > 0; i--) {
        const j = random(i + 1);
        [chars[i], chars[j]] = [chars[j], chars[i]];
    }

    output.value = chars.join("");

    // Indicateur de robustesse
    const score =
        (length >= 12 ? 1 : 0) +
        (length >= 16 ? 1 : 0) +
        (length >= 24 ? 1 : 0) +
        (groups.length >= 3 ? 1 : 0) +
        (groups.length === 4 ? 1 : 0);

    const levels = [
        "WEAK", "LOW", "MEDIUM",
        "GOOD", "STRONG", "VERY STRONG"
    ];

    strength.textContent = levels[score];
    strengthBar.style.width = ((score + 1) / 6 * 100) + "%";

    message.textContent = "Password generated successfully!";

});

// Copier
copyBtn.addEventListener("click", async () => {

    if (!output.value) {
        message.textContent = "Generate a password first!";
        return;
    }

    try {
        await navigator.clipboard.writeText(output.value);
        message.textContent = "Password copied!";
    } catch {
        output.select();
        message.textContent = "Press CTRL+C to copy.";
    }

});
