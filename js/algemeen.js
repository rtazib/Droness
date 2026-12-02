// Code die op ELKE pagina nodig is.
// Let op: alle script-bestanden delen dezelfde variabelen, dus elke naam mag maar één keer voorkomen.


// ---------- Menu openen en sluiten op mobiel (events + classList, les 13) ----------

let menuKnop = document.querySelector(".nav__toggle");

menuKnop.addEventListener("click", function () {
    // toggle: class toevoegen als ze er niet is, weghalen als ze er wel is
    document.body.classList.toggle("nav-open");

    if (document.body.classList.contains("nav-open")) {
        menuKnop.innerHTML = "Sluiten";
        menuKnop.setAttribute("aria-expanded", "true");
    } else {
        menuKnop.innerHTML = "Menu";
        menuKnop.setAttribute("aria-expanded", "false");
    }
});


// Klik je in het open menu op een link (bv. Portfolio op de homepage), dan sluit het menu.
// Anders blijft het menu over de pagina liggen terwijl je naar #portfolio springt.
let menuLinks = document.querySelectorAll(".nav__link");

for (let i = 0; i < menuLinks.length; i++) {
    menuLinks[i].addEventListener("click", function () {
        document.body.classList.remove("nav-open");
        menuKnop.innerHTML = "Menu";
        menuKnop.setAttribute("aria-expanded", "false");
    });
}
