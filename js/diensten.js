// Servicepagina: tabs. Klik op een dienst en je ziet enkel de info en foto's van die dienst.
// Daarnaast schikt dit script de foto's van elke dienst, hoeveel het er ook zijn.


let tabKnoppen = document.querySelectorAll(".tab");
let tabPanelen = document.querySelectorAll(".tabpaneel");


// Toont het paneel met deze id en maakt de bijhorende tab actief
function toonDienst(dienst) {
    // Alle tabs uit, alle panelen verbergen...
    for (let i = 0; i < tabKnoppen.length; i++) {
        tabKnoppen[i].classList.remove("actief");
        tabKnoppen[i].setAttribute("aria-selected", "false");
    }
    for (let i = 0; i < tabPanelen.length; i++) {
        tabPanelen[i].classList.add("verborgen");
    }

    // ...en dan enkel de gekozen tab en het gekozen paneel tonen
    let knop = document.querySelector(".tab[data-tab=" + dienst + "]");
    knop.classList.add("actief");
    knop.setAttribute("aria-selected", "true");
    document.querySelector("#" + dienst).classList.remove("verborgen");
}


// Klik op een tab (this = de aangeklikte knop, les 13)
for (let i = 0; i < tabKnoppen.length; i++) {
    tabKnoppen[i].addEventListener("click", function () {
        toonDienst(this.getAttribute("data-tab"));
    });
}


// Kom je binnen via bv. diensten.html#vastgoed? Open dan meteen die tab.
// replace (les 11) haalt het "#" weg, zodat enkel "vastgoed" overblijft.
let dienstUitAdres = window.location.hash.replace("#", "");

if (dienstUitAdres === "bouwvooruitgang" || dienstUitAdres === "vastgoed" || dienstUitAdres === "inspectie" || dienstUitAdres === "andere") {
    toonDienst(dienstUitAdres);
}


// ---------- Foto's per dienst ----------
// In de HTML mag elke dienst 0, 1, 2, 3 of 4 foto's hebben. Deze functie bekijkt
// hoeveel foto's er in het fotovak staan en past de schikking daaraan aan:
// - geen foto's: er komt een melding met een link naar het portfolio;
// - een oneven aantal: de eerste foto wordt breed, zodat er geen gat in het raster blijft.
function schikFotos(fotovak) {
    let fotos = fotovak.querySelectorAll("img");

    if (fotos.length === 0) {
        fotovak.classList.add("leeg");
        fotovak.innerHTML = "<p class=\"label\">Foto's van deze dienst volgen binnenkort.</p>" +
            "<a class=\"btn\" href=\"index.html#portfolio\">Bekijk ons portfolio</a>";
        return;
    }

    // Eerst alle foto's gewoon (smal) maken, dan de eerste breed als het aantal oneven is.
    // % (rest bij delen) is 1 bij een oneven getal.
    for (let i = 0; i < fotos.length; i++) {
        fotos[i].classList.remove("breed");
    }
    if (fotos.length % 2 === 1) {
        fotos[0].classList.add("breed");
    }
}


// Een foto die niet laadt (verkeerde naam, bestand weg) halen we weg
// en daarna schikken we de overgebleven foto's opnieuw.
function verwijderKapotteFoto(foto) {
    let fotovak = foto.parentElement;
    foto.remove(); // (extra)
    schikFotos(fotovak);
}


let fotovakken = document.querySelectorAll(".tabpaneel__fotos");

for (let i = 0; i < fotovakken.length; i++) {
    let fotos = fotovakken[i].querySelectorAll("img");

    for (let j = 0; j < fotos.length; j++) {
        // "error" gebeurt wanneer de browser de foto niet kan laden
        fotos[j].addEventListener("error", function () {
            verwijderKapotteFoto(this);
        });

        // (extra) Was de foto al mislukt voor dit script liep? complete = klaar met laden,
        // naturalWidth = 0 betekent: er is geen beeld.
        if (fotos[j].complete && fotos[j].naturalWidth === 0) {
            fotos[j].remove();
        }
    }

    schikFotos(fotovakken[i]);
}
