/* =========================================================
   CN MONTAGENS
   SCRIPT.JS
   ========================================================= */


/* =========================================================
   ANIMAÇÃO AO ENTRAR NA TELA
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    const elements =
        document.querySelectorAll(
            ".service-card, .feature, .testimonial, .gallery img, .contact-box"
        );


    elements.forEach(function (element) {

        element.classList.add("fade-in");

    });


    const observer =
        new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.15
            }
        );


    elements.forEach(function (element) {

        observer.observe(element);

    });

});


/* =========================================================
   RASTREAMENTO DE CLIQUES NO WHATSAPP
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    const whatsappLinks =
        document.querySelectorAll(
            'a[href*="wa.me"]'
        );


    whatsappLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            /*
             * Caso você futuramente instale
             * Google Analytics ou Google Tag Manager,
             * poderá registrar esse evento aqui.
             */

            console.log(
                "Clique no WhatsApp registrado."
            );

        });

    });

});


/* =========================================================
   ATUALIZAÇÃO AUTOMÁTICA DO ANO
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    const copyright =
        document.querySelector(".copyright");


    if (copyright) {

        const anoAtual =
            new Date().getFullYear();


        copyright.innerHTML =
            `© ${anoAtual} CN Montagens. Todos os direitos reservados.`;

    }

});


/* =========================================================
   PROTEÇÃO BÁSICA CONTRA ERROS DE IMAGEM
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    const images =
        document.querySelectorAll("img");


    images.forEach(function (image) {

        image.addEventListener("error", function () {

            console.warn(
                "Imagem não encontrada:",
                image.src
            );

        });

    });

});