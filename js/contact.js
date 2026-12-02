// Contactformulier: velden controleren en het bericht "versturen" (forms + JS, les 13).
// toonFout, wisFouten en toonBevestiging staan in js/formulier.js.


let contactForm = document.querySelector("#contact-form");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault(); // de pagina niet herladen
    wisFouten();

    // Waarden uit de velden lezen met .value
    let voornaam = document.querySelector("#voornaam").value.trim();
    let achternaam = document.querySelector("#achternaam").value.trim();
    let telefoon = document.querySelector("#telefoon").value.trim();
    let email = document.querySelector("#email").value.trim();
    let bericht = document.querySelector("#bericht").value.trim();

    // Controleren met if (les 10)
    if (voornaam.length < 2) {
        toonFout("voornaam", "Vul uw naam in.");
    }
    if (achternaam.length < 2) {
        toonFout("achternaam", "Vul uw achternaam in.");
    }
    if (telefoon !== "" && telefoon.length < 8) {
        toonFout("telefoon", "Dit nummer lijkt niet te kloppen.");
    }
    if (email.includes("@") === false || email.includes(".") === false) {
        toonFout("email", "Vul een geldig e-mailadres in.");
    }
    if (bericht.length < 10) {
        toonFout("bericht", "Schrijf een bericht van minstens 10 tekens.");
    }

    if (aantalFouten > 0) {
        formStatus.innerHTML = "Controleer de gemarkeerde velden.";
        return; // stoppen: niet versturen
    }

    // Alles samen in één object (les 12)
    let contactBericht = {
        voornaam: voornaam,
        achternaam: achternaam,
        telefoon: telefoon,
        email: email,
        bericht: bericht
    };

    // TODO: er is nog geen server. Voorlopig tonen we het bericht enkel in de console (F12).
    console.log(contactBericht);

    toonBevestiging(contactForm);
});
