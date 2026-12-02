// Gedeelde code voor de formulieren op contact.html en offerte.html:
// foutmeldingen tonen en wissen. Laad dit bestand VÓÓR contact.js of offerte.js.


let formStatus = document.querySelector("#form-status");
let aantalFouten = 0;


// veldNaam is de id van het veld, bv. "naam" → de foutmelding komt in #naam-fout
function toonFout(veldNaam, melding) {
    document.querySelector("#" + veldNaam + "-fout").innerHTML = melding;

    // Bij een groep keuzes (bv. "dienst") bestaat er geen veld met die id: dan is veld null
    let veld = document.querySelector("#" + veldNaam);
    if (veld !== null) {
        veld.classList.add("fout");
        if (aantalFouten === 0) {
            veld.focus(); // de cursor springt naar het eerste foute veld
        }
    }

    aantalFouten++;
}

function wisFouten() {
    aantalFouten = 0;
    formStatus.innerHTML = "";

    let meldingen = document.querySelectorAll(".field__error");
    for (let i = 0; i < meldingen.length; i++) {
        meldingen[i].innerHTML = "";
    }

    let fouteVelden = document.querySelectorAll(".fout");
    for (let i = 0; i < fouteVelden.length; i++) {
        fouteVelden[i].classList.remove("fout");
    }
}


// Formulier verbergen en de bevestiging tonen
function toonBevestiging(formulier) {
    formulier.classList.add("verborgen");
    let bevestiging = document.querySelector("#bevestiging");
    bevestiging.classList.remove("verborgen");
    bevestiging.scrollIntoView(); // (extra) naar de bevestiging scrollen
}
