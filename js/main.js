// Gå gjennom hver "Se mer"-knapp
document.querySelectorAll(".textBox").forEach((knapp) => {
    // Finn modalen som hører til akkurat denne knappen
    const modal = knapp.parentElement.querySelector(".overlay");

    // Flytt modalen ut til <body>. Glass-effekten (backdrop-filter) på terminalen
    // ville ellers fange og klippe den fastlåste (position: fixed) pop-upen.
    document.body.appendChild(modal);

    const lukkKnapp = modal.querySelector(".lukk");

    // Åpne
    knapp.addEventListener("click", () => {
        modal.style.display = "flex";
    });

    // Lukk på kryss
    lukkKnapp.addEventListener("click", () => {
        modal.style.display = "none";
    });

    // Lukk når man klikker på det grå utenfor popup-en
    modal.addEventListener("click", (e) => {
        if (e.target === modal) {
            modal.style.display = "none";
        }
    });
});

// Lukk med Escape-tasten (lukker alle åpne)
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        document.querySelectorAll(".overlay").forEach((modal) => {
            modal.style.display = "none";
        });
    }
});
