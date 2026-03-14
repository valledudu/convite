function confirmar(){

const campo = document.getElementById("campoNome");

campo.style.display = "flex";

criarBaloes();

}

const enviarBtn = document.getElementById("enviarBtn");

enviarBtn.addEventListener("click", () => {

const nome = document.getElementById("nome").value;

if(nome === ""){
alert("Digite seu nome!");
return;
}

soltarConfete();

const numero = "5561986621987"; // coloque seu número

const mensagem = `Olá! Meu nome é ${nome} e estou confirmando presença no aniversário 🎉`;

const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;

setTimeout(() => {

window.open(url, "_blank");

},1200);

});

function criarBaloes(){

const container = document.getElementById("baloes-container");

for(let i=0;i<15;i++){

const balao = document.createElement("div");

balao.classList.add("balao");

balao.innerHTML = "🎈";

balao.style.left = Math.random()*100 + "vw";

balao.style.animationDuration = (4 + Math.random()*3) + "s";

container.appendChild(balao);

setTimeout(() => {

balao.remove();

},6000);

}

}

function soltarConfete(){

const canvas = document.getElementById("confete");

const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let pecas = [];

for(let i=0;i<150;i++){

pecas.push({

x: Math.random()*canvas.width,
y: Math.random()*canvas.height,
r: Math.random()*6+2,
d: Math.random()*50

});

}

function desenhar(){

ctx.clearRect(0,0,canvas.width,canvas.height);

ctx.fillStyle = "gold";

pecas.forEach(p => {

ctx.beginPath();
ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
ctx.fill();

});

atualizar();

}

function atualizar(){

pecas.forEach(p => {

p.y += 2;

if(p.y > canvas.height){

p.y = 0;

}

});

}

setInterval(desenhar,20);

}