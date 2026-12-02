// Lightbox: een foto groot bekijken, met vorige/volgende en sluiten.
// Wordt gebruikt op de homepage en op de portfoliopagina.
// Andere scripts openen de lightbox met: openLightbox(lijstMetKaartjes, nummerVanHetKaartje)


let lightbox = document.querySelector("#lightbox");
let lightboxFoto = document.querySelector("#lightbox-foto");
let lightboxTeller = document.querySelector("#lightbox-teller");

let lightboxKaartjes = []; // de foto's waar je door kunt bladeren
let lightboxIndex = 0;     // welke foto nu getoond wordt (telt vanaf 0)


// Zet 1 als "01" (zelfde stijl als de andere nummers op de site)
function metNul(getal) {
    if (getal < 10) {
        return "0" + getal;
    }
    return "" + getal;
}

// Toont de foto op positie lightboxIndex
function toonFoto() {
    let kaartje = lightboxKaartjes[lightboxIndex];
    let foto = kaartje.querySelector("img");

    // Attributen lezen en schrijven (getAttribute / setAttribute, les 13)
    lightboxFoto.setAttribute("src", foto.getAttribute("src"));
    lightboxFoto.setAttribute("alt", foto.getAttribute("alt"));

    lightboxTeller.innerHTML = metNul(lightboxIndex + 1) + " / " + metNul(lightboxKaartjes.length);
}

function openLightbox(kaartjes, index) {
    lightboxKaartjes = kaartjes;
    lightboxIndex = index;
    toonFoto();
    lightbox.classList.add("open");
    document.body.classList.add("geen-scroll");
}

function sluitLightbox() {
    lightbox.classList.remove("open");
    document.body.classList.remove("geen-scroll");
}

// Modulus % (les 11): na de laatste foto begin je terug bij de eerste
function volgendeFoto() {
    lightboxIndex = (lightboxIndex + 1) % lightboxKaartjes.length;
    toonFoto();
}

function vorigeFoto() {
    lightboxIndex = (lightboxIndex - 1 + lightboxKaartjes.length) % lightboxKaartjes.length;
    toonFoto();
}


// Event listeners: geen haakjes achter de functienaam!
document.querySelector("#lightbox-sluiten").addEventListener("click", sluitLightbox);
document.querySelector("#lightbox-volgende").addEventListener("click", volgendeFoto);
document.querySelector("#lightbox-vorige").addEventListener("click", vorigeFoto);

// Bedienen met het toetsenbord: Esc, pijl links en pijl rechts
document.addEventListener("keydown", function (event) {
    if (lightbox.classList.contains("open") === false) {
        return; // lightbox is dicht: niets doen
    }

    if (event.key === "Escape") {
        sluitLightbox();
    } else if (event.key === "ArrowRight") {
        volgendeFoto();
    } else if (event.key === "ArrowLeft") {
        vorigeFoto();
    }
});
