// 1. MENSAJE DE BIENVENIDA
alert("¡Hola! Bienvenida a mi portafolio");

// 2. CAMBIAR TEXTO DE UN PÁRRAFO (Si le da click en el titulo de la card del portafolio "Valentina" cambia el texto que tiene abajo)
let parrafo = document.querySelector(".subtitle");

function cambiarTexto() {
    parrafo.innerText = `Soy Valentina y me encanta resolver problemas lógicos. Para mí, programar es como enfrentarme a un rompecabezas gigante, para pensar con claridad y precisión. Me apasiona transformar ideas abstractas en código que funciona, sentir esa satisfacción cuando todo encaja y la solución cobra vida.`;
    parrafo.style.color = "#7800A3"; // Opcional: cambia el color para que se note el cambio
}

// 3. MOSTRAR / OCULTAR CONTENIDO (Formulario del portafolio)
let formulario = document.querySelector(".contact-form");

function mostrarOcultar() {
    if (formulario.style.display === "none") {
        formulario.style.display = "flex"; // Si está oculto, lo muestra (lo deja flex para)
    } else {
        formulario.style.display = "none";  // Si está a la vista, lo oculta
    }
}