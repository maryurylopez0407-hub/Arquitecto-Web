const flecha = document.querySelector(".volver-inicio");

function controlarFlecha() {
    if (window.scrollY > (document.documentElement.scrollHeight - window.innerHeight) / 2) {
        flecha.classList.add("mostrar");
    } else {
        flecha.classList.remove("mostrar");
    }
}

window.addEventListener("scroll", controlarFlecha);

controlarFlecha();