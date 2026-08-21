function verJogos() {

    document
        .getElementById("jogos")
        .scrollIntoView({
            behavior: "smooth"
        });

}


function jogar(nomeDoJogo) {

    alert(
        "🎮 Você selecionou: " +
        nomeDoJogo +
        "\n\nO jogo será iniciado em breve!"
    );

}


document
    .querySelector(".login-btn")
    .addEventListener("click", function () {

        alert(
            "🔐 Área de login\n\n" +
            "Sistema de login será implementado."
        );

    });