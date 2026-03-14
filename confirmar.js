const confirmarBtn = document.getElementById("confirmarBtn");
const enviarBtn = document.getElementById("enviarBtn");
const campoNome = document.getElementById("campoNome");

confirmarBtn.addEventListener("click", () => {
    campoNome.style.display = "block";
});

enviarBtn.addEventListener("click", () => {

    const nome = document.getElementById("nome").value;

    if(nome === ""){
        alert("Digite seu nome!");
        return;
    }

    const numero = "SEUNUMERO";

    const mensagem = `Olá! Meu nome é ${nome} e estou confirmando presença no aniversário 🎉`;

    const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;

    window.open(url, "_blank");

});