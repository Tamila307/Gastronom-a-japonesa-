// Fase 4 - Gastronomía japonesa
document.addEventListener('DOMContentLoaded', function () {
    // 1. MENÚ DESPLEGABLE: eventos mouseover y mouseout solicitados en la guía.
    const elementosMenu = document.querySelectorAll('.nav-item');

    elementosMenu.forEach(function (elemento) {
        const enlace = elemento.querySelector(':scope > a');

        elemento.addEventListener('mouseover', function () {
            elemento.classList.add('menu-abierto');
            if (enlace) enlace.setAttribute('aria-expanded', 'true');
        });

        elemento.addEventListener('mouseout', function () {
            elemento.classList.remove('menu-abierto');
            if (enlace) enlace.setAttribute('aria-expanded', 'false');
        });

        // Permite abrir/cerrar el submenú con clic, útil en pantallas táctiles.
        if (enlace) {
            enlace.addEventListener('click', function (evento) {
                const destino = enlace.getAttribute('href');
                if (destino && destino.startsWith('#')) {
                    evento.preventDefault();
                    const abierto = elemento.classList.toggle('menu-abierto');
                    enlace.setAttribute('aria-expanded', String(abierto));
                }
            });
        }
    });

    // 2. MENSAJE PERSONALIZADO: manipulación del DOM según hora e idioma.
    const mensaje = document.getElementById('mensaje-bienvenida');
    if (mensaje) {
        const hora = new Date().getHours();
        const idioma = document.documentElement.lang.toLowerCase();

        let saludoES;
        let saludoEN;

        if (hora >= 5 && hora < 12) {
            saludoES = '¡Buenos días! Bienvenido a nuestro recorrido por la gastronomía japonesa.';
            saludoEN = 'Good morning! Welcome to our journey through Japanese gastronomy.';
        } else if (hora >= 12 && hora < 19) {
            saludoES = '¡Buenas tardes! Descubre los sabores y tradiciones de Japón.';
            saludoEN = 'Good afternoon! Discover the flavors and traditions of Japan.';
        } else {
            saludoES = '¡Buenas noches! Explora la cultura y la gastronomía japonesa.';
            saludoEN = 'Good evening! Explore Japanese culture and gastronomy.';
        }

        mensaje.textContent = idioma.startsWith('en') ? saludoEN : saludoES;
    }

    // 3. SLIDER: cambio automático con setInterval y navegación manual.
    const imagenes = Array.from(document.querySelectorAll('.slider-imagen'));
    const botonAnterior = document.querySelector('.slider-boton.anterior');
    const botonSiguiente = document.querySelector('.slider-boton.siguiente');
    const indicador = document.querySelector('.slider-indicador');

    if (imagenes.length > 0) {
        let indiceActual = 0;

        function mostrarImagen(indice) {
            imagenes[indiceActual].classList.remove('activa');
            indiceActual = (indice + imagenes.length) % imagenes.length;
            imagenes[indiceActual].classList.add('activa');

            if (indicador) {
                indicador.textContent = (indiceActual + 1) + ' / ' + imagenes.length;
            }
        }

        function siguiente() {
            mostrarImagen(indiceActual + 1);
        }

        function anterior() {
            mostrarImagen(indiceActual - 1);
        }

        if (botonSiguiente) botonSiguiente.addEventListener('click', siguiente);
        if (botonAnterior) botonAnterior.addEventListener('click', anterior);

        // Cambia de imagen cada 4 segundos.
        let temporizador = setInterval(siguiente, 4000);

        // Al interactuar manualmente, reinicia el intervalo.
        [botonAnterior, botonSiguiente].forEach(function (boton) {
            if (boton) {
                boton.addEventListener('click', function () {
                    clearInterval(temporizador);
                    temporizador = setInterval(siguiente, 4000);
                });
            }
        });
    }
});
