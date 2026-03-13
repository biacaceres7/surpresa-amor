function abrirCarta(){

const envelope = document.querySelector(".envelope");

envelope.classList.toggle("aberto");

}

function criarCoracao(){

const container = document.querySelector(".hearts");

const coracao = document.createElement("div");

coracao.classList.add("heart");

coracao.innerHTML = "❤️";

coracao.style.left = Math.random() * 100 + "vw";

container.appendChild(coracao);

setTimeout(function(){
coracao.remove();
},4000);

}

setInterval(criarCoracao,300);