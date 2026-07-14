// =======================================
// HEADER AL HACER SCROLL
// =======================================

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 60) {

        header.style.background = "rgba(15,15,15,.95)";
        header.style.boxShadow = "0 10px 30px rgba(0,0,0,.25)";

    } else {

        header.style.background = "rgba(20,20,20,.55)";
        header.style.boxShadow = "none";

    }

});

// =======================================
// AÑO AUTOMÁTICO
// =======================================

const copyright = document.querySelector(".copyright");

if (copyright) {

    copyright.innerHTML = `© ${new Date().getFullYear()} Mendieta Complejo Gastronómico. Todos los derechos reservados.`;

}