// Servicepagina: tabs. Klik op een dienst en je ziet enkel de info en foto's van die dienst.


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
