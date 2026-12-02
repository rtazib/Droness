// Homepage: typ-effect in de slogan, de foto-accordeon en de portfolio.


// ---------- Typ-effect: de slogan verschijnt letter per letter (setTimeout, les 13) ----------

// De slogan bestaat uit twee delen: "Jouw project" en (iets hoger) "op een hoger niveau."
let deel1 = document.querySelector("#getypt-1");
let deel2 = document.querySelector("#getypt-2");
let hoger = document.querySelector(".hero__hoger");
let cursor = document.querySelector(".caret");

let tekst1 = deel1.getAttribute("data-tekst"); // data-*-attribuut (les 13)
let tekst2 = deel2.getAttribute("data-tekst");
let aantalLetters = 0;

function typVolgendeLetter() {
    aantalLetters++;

    if (aantalLetters <= tekst1.length) {
        // slice(0, x) = de eerste x tekens van de tekst (les 11)
        deel1.innerHTML = tekst1.slice(0, aantalLetters);
    } else {
        // Deel 1 is klaar: de cursor verhuist mee naar het hogere deel
        hoger.appendChild(cursor);
        deel2.innerHTML = tekst2.slice(0, aantalLetters - tekst1.length);
    }

    if (aantalLetters < tekst1.length + tekst2.length) {
        setTimeout(typVolgendeLetter, 45); // na 45 milliseconden de volgende letter
    }
}

deel1.innerHTML = "";
deel2.innerHTML = "";
setTimeout(typVolgendeLetter, 300);


// ---------- Accordeon: de foto waar je over gaat (of op tikt) gaat open en krijgt kleur ----------

let accordeonItems = document.querySelectorAll(".accordeon__item");

function openAccordeon(item) {
    // Eerst bij alle foto's "open" weghalen...
    for (let i = 0; i < accordeonItems.length; i++) {
        accordeonItems[i].classList.remove("open");
    }
    // ...en dan enkel bij deze foto zetten
    item.classList.add("open");
}

for (let i = 0; i < accordeonItems.length; i++) {
    // mouseenter: de muis gaat over de foto (computer)
    accordeonItems[i].addEventListener("mouseenter", function () {
        openAccordeon(this);
    });
    // click: tikken op de foto (smartphone)
    accordeonItems[i].addEventListener("click", function () {
        openAccordeon(this);
    });
}


// ---------- Portfolio: klik op een foto om de lightbox te openen (js/lightbox.js) ----------

let portfolioKaartjes = document.querySelectorAll(".gallery .card");

// Met "let i" in de for-loop onthoudt elke klikfunctie zijn eigen nummer i.
// De foto-knop (.card__open) opent de lightbox.
for (let i = 0; i < portfolioKaartjes.length; i++) {
    let fotoKnop = portfolioKaartjes[i].querySelector(".card__open");
    fotoKnop.addEventListener("click", function () {
        openLightbox(portfolioKaartjes, i);
    });
}
