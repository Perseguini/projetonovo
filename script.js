
/* =========================================
   ÁLBUM DIGITAL - VIRADA DE PÁGINAS
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const slides = document.querySelectorAll(
        ".pagina-inicial .slide"
    );

    const indicadores = document.querySelectorAll(
        ".pagina-inicial .indicador"
    );

    if (slides.length === 0) return;

    let slideAtual = 0;
    let animando = false;

    const tempoTroca = 5000;
    const tempoAnimacao = 1400;

    // Configuração inicial
    slides.forEach((slide, index) => {

        slide.classList.remove("ativo", "virando");

        if (index === 0) {
            slide.classList.add("ativo");
        }

    });

    function proximoSlide() {

        if (animando || slides.length < 2) return;

        animando = true;

        const atual = slides[slideAtual];

        const proximo = (slideAtual + 1) % slides.length;

        const seguinte = slides[proximo];

        // Prepara a próxima página
        seguinte.classList.add("ativo");

        // Inicia a virada da página atual
        atual.classList.remove("ativo");
        atual.classList.add("virando");

        // Atualiza os indicadores
        indicadores.forEach((indicador, index) => {

            indicador.classList.toggle(
                "ativo",
                index === proximo
            );

        });

        slideAtual = proximo;

        // Finaliza a animação
        setTimeout(function () {

            atual.classList.remove("virando");

            animando = false;

        }, tempoAnimacao);

    }

    // Indicador inicial
    indicadores.forEach((indicador, index) => {

        indicador.classList.toggle("ativo", index === 0);

    });

    // Troca automática
    setInterval(proximoSlide, tempoTroca);

});
