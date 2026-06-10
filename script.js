$(document).ready(function () {

    $("#contador").text($(".curso").length);

    $("#btnConteudo").click(function () {
        $("#conteudoExtra").slideToggle();
    });

    $("#modoEscuro").click(function () {
        $("body").toggleClass("dark-mode");
    });

    $("#pesquisa").keyup(function () {

        let valor = $(this).val().toLowerCase();

        $(".curso").filter(function () {

            $(this).toggle(
                $(this).text().toLowerCase().indexOf(valor) > -1
            );

        });

    });

    $("#formContato").submit(function (e) {

        e.preventDefault();

        alert("Obrigado por entrar em contato!");

    });

    $("#topo").click(function () {

        $("html, body").animate({
            scrollTop: 0
        }, 500);

    });

    $("#dataAtual").text(
        new Date().toLocaleDateString("pt-BR")
    );

});