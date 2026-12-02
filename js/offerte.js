// Offerteformulier: extra vragen tonen, velden controleren en de aanvraag "versturen" (forms + JS, les 13).
// toonFout, wisFouten en toonBevestiging staan in js/formulier.js.


let offerteForm = document.querySelector("#offerte-form");
let dienstVakjes = document.querySelectorAll("input[name=dienst]");
let wanneerKeuzes = document.querySelectorAll("input[name=wanneer]");
let frequentieVeld = document.querySelector("#frequentie-veld");
let datumVeld = document.querySelector("#datum");


// ---------- Dienst vooraf aanvinken ----------
// De knop "Offerte voor vastgoed" linkt naar offerte.html?dienst=vastgoed
// replace (les 11) haalt "?dienst=" weg, zodat enkel "vastgoed" overblijft.

let gekozenDienst = window.location.search.replace("?dienst=", "");

for (let i = 0; i < dienstVakjes.length; i++) {
    if (dienstVakjes[i].value === gekozenDienst) {
        dienstVakjes[i].checked = true;
    }
}


// ---------- "Eenmalig of terugkerend?" enkel tonen als Bouwvooruitgang aangevinkt is ----------

function toonFrequentie() {
    let bouwAangevinkt = document.querySelector("input[name=dienst][value=bouwvooruitgang]").checked;

    if (bouwAangevinkt) {
        frequentieVeld.classList.remove("verborgen");
    } else {
        frequentieVeld.classList.add("verborgen");
    }
}

for (let i = 0; i < dienstVakjes.length; i++) {
    dienstVakjes[i].addEventListener("change", toonFrequentie);
}
toonFrequentie(); // ook meteen uitvoeren, voor als de dienst vooraf aangevinkt is


// ---------- De datumkiezer enkel tonen bij "Op een datum" ----------

// (extra) Vandaag als "jjjj-mm-dd": een datum in het verleden kan je niet kiezen
let vandaag = new Date().toISOString().slice(0, 10);
datumVeld.setAttribute("min", vandaag);

function toonDatum() {
    let wanneer = document.querySelector("input[name=wanneer]:checked").value;

    if (wanneer === "datum") {
        datumVeld.classList.remove("verborgen");
    } else {
        datumVeld.classList.add("verborgen");
    }
}

for (let i = 0; i < wanneerKeuzes.length; i++) {
    wanneerKeuzes[i].addEventListener("change", toonDatum);
}


// ---------- Versturen ----------

offerteForm.addEventListener("submit", function (event) {
    event.preventDefault(); // de pagina niet herladen
    wisFouten();

    // Blok 1: waarden uit de velden lezen met .value
    let naam = document.querySelector("#naam").value.trim();
    let bedrijf = document.querySelector("#bedrijf").value.trim();
    let email = document.querySelector("#email").value.trim();
    let telefoon = document.querySelector("#telefoon").value.trim();

    // Blok 2: radio buttons en checkboxes, zoek de aangevinkte (pseudo-class :checked)
    let diensten = document.querySelectorAll("input[name=dienst]:checked");
    let frequentie = document.querySelector("input[name=frequentie]:checked"); // null als niets gekozen
    let locatie = document.querySelector("#locatie").value.trim();
    let wanneer = document.querySelector("input[name=wanneer]:checked").value;
    let datum = datumVeld.value; // "jjjj-mm-dd" of "" als er niets gekozen is
    let levering = document.querySelector("input[name=levering]:checked");

    // Blok 3
    let omschrijving = document.querySelector("#omschrijving").value.trim();
    let bestand = document.querySelector("#bestand").files; // (extra) lijst met gekozen bestanden

    // Controleren met if (les 10)
    if (naam.length < 2) {
        toonFout("naam", "Vul uw naam in.");
    }
    if (email.includes("@") === false || email.includes(".") === false) {
        toonFout("email", "Vul een geldig e-mailadres in.");
    }
    if (telefoon.length < 8) {
        toonFout("telefoon", "Vul een geldig telefoonnummer in.");
    }
    if (diensten.length === 0) {
        toonFout("dienst", "Kies minstens één dienst.");
    }
    if (frequentieVeld.classList.contains("verborgen") === false && frequentie === null) {
        toonFout("frequentie", "Kies eenmalig of hoe vaak we moeten vliegen.");
    }
    if (locatie.length < 2) {
        toonFout("locatie", "Vul de gemeente of het adres van het project in.");
    }
    if (wanneer === "datum" && datum === "") {
        toonFout("datum", "Kies een datum, of duid 'Zo snel mogelijk' of 'Flexibel' aan.");
    } else if (wanneer === "datum" && datum < vandaag) {
        // Datums als "jjjj-mm-dd" kan je gewoon als tekst vergelijken
        toonFout("datum", "Deze datum ligt in het verleden.");
    }

    if (aantalFouten > 0) {
        formStatus.innerHTML = "Controleer de gemarkeerde velden.";
        return; // stoppen: niet versturen
    }

    // Alle aangevinkte diensten in een array steken (push, les 11)
    let dienstenLijst = [];
    for (let i = 0; i < diensten.length; i++) {
        dienstenLijst.push(diensten[i].value);
    }

    // Alles samen in één object (les 12), ternary operator (les 10) voor wat leeg mag zijn
    let aanvraag = {
        naam: naam,
        bedrijf: bedrijf,
        email: email,
        telefoon: telefoon,
        diensten: dienstenLijst,
        frequentie: frequentie === null ? "" : frequentie.value,
        locatie: locatie,
        wanneer: wanneer === "datum" ? datum : wanneer,
        levering: levering === null ? "" : levering.value,
        omschrijving: omschrijving,
        bestand: bestand.length === 0 ? "" : bestand[0].name
    };

    // TODO: er is nog geen server. Voorlopig tonen we de aanvraag enkel in de console (F12).
    console.log(aanvraag);

    // Een uniek nummer: milliseconden sinds 1970 (getTime, les 11)
    document.querySelector("#aanvraag-nummer").innerHTML = "Q-" + new Date().getTime();

    toonBevestiging(offerteForm);
});
