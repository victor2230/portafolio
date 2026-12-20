document.addEventListener("DOMContentLoaded", function () {
    /* Menú hamburguesa: móvil y tableta (hasta 992 px) */
    var boton = document.querySelector(".menu-toggle");
    var menu = document.getElementById("menu-principal");
    var pantallaEscritorio = window.matchMedia("(min-width: 993px)");

    function cambiarMenu(abierto) {
        boton.setAttribute("aria-expanded", String(abierto));
        menu.classList.toggle("menu-abierto", abierto);
    }

    if (boton && menu) {
        boton.addEventListener("click", function () {
            cambiarMenu(boton.getAttribute("aria-expanded") !== "true");
        });

        /* Cerrar con la tecla Escape */
        document.addEventListener("keydown", function (evento) {
            if (evento.key === "Escape" && boton.getAttribute("aria-expanded") === "true") {
                cambiarMenu(false);
                boton.focus();
            }
        });

        /* Al elegir una opción, el menú se cierra */
        menu.querySelectorAll("a").forEach(function (enlace) {
            enlace.addEventListener("click", function () {
                cambiarMenu(false);
            });
        });

        /* En escritorio la navegación siempre visible y el botón se reinicia */
        pantallaEscritorio.addEventListener("change", function (evento) {
            if (evento.matches) {
                cambiarMenu(false);
            }
        });
    }

    /* Botón Ir arriba: aparece después de bajar 400 px */
    var botonSubir = document.querySelector(".boton-subir");
    var umbral = 400;

    function actualizarBotonSubir() {
        botonSubir.classList.toggle("visible", window.scrollY > umbral);
    }

    if (botonSubir) {
        window.addEventListener("scroll", actualizarBotonSubir, { passive: true });
        actualizarBotonSubir();

        botonSubir.addEventListener("click", function (evento) {
            evento.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }
});

