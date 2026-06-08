const inicio = new Date("2024-12-01T00:00:00");

function atualizarContador(){

    const agora = new Date();

    const diferenca = agora - inicio;

    const dias = Math.floor(diferenca / 1000 / 60 / 60 / 24);

    const horas =
        Math.floor(diferenca / 1000 / 60 / 60) % 24;

    const minutos =
        Math.floor(diferenca / 1000 / 60) % 60;

    const segundos =
        Math.floor(diferenca / 1000) % 60;

    document.getElementById("contador").innerHTML =
    `${dias} dias,
     ${horas} horas,
     ${minutos} minutos e
     ${segundos} segundos juntos ❤️`;
}

setInterval(atualizarContador,1000);

atualizarContador();

function alternarMusica(){

    const musica =
        document.getElementById("musica");

    const botao =
        document.getElementById("botaoMusica");

    if(musica.paused){

        musica.play();

        botao.innerHTML =
            "⏸️ Pausar Música";

    }else{

        musica.pause();

        botao.innerHTML =
            "▶️ Tocar Nossa Música";

    }

}

function criarCoracao(){

    const heart = document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "❤";

    heart.style.left =
        Math.random() * window.innerWidth + "px";

    heart.style.fontSize =
        (Math.random()*20+15)+"px";

    document
        .getElementById("hearts")
        .appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },8000);
}

setInterval(criarCoracao,500);

window.onload = function(){

    const botao = document.getElementById("surpresa");

    botao.addEventListener("click",()=>{

        alert(`❤️ Zélia ❤️

Você é a mulher da minha vida.

Obrigado por cada momento,
cada sorriso,
cada abraço
e por fazer parte da minha história.

Eu te amo. ❤️

- Richard`);

        // Chuva de corações
        for(let i = 0; i < 50; i++){

            const heart = document.createElement("div");

            heart.innerHTML = "❤️";

            heart.style.position = "fixed";
            heart.style.left = Math.random() * 100 + "vw";
            heart.style.top = "-20px";
            heart.style.fontSize = (20 + Math.random() * 30) + "px";
            heart.style.zIndex = "99999";
            heart.style.pointerEvents = "none";

            document.body.appendChild(heart);

            const duracao = 3000 + Math.random() * 3000;

            heart.animate([
                {
                    transform: "translateY(0px) rotate(0deg)",
                    opacity: 1
                },
                {
                    transform: `translateY(${window.innerHeight + 100}px) rotate(${Math.random()*720}deg)`,
                    opacity: 0
                }
            ],{
                duration: duracao,
                easing: "linear"
            });

            setTimeout(()=>{
                heart.remove();
            }, duracao);

        }

    });

};    


window.addEventListener("load", () => {

    const modal = document.getElementById("modalFoto");
    const fotoAmpliada = document.getElementById("fotoAmpliada");
    const fechar = document.querySelector(".fechar");
    const imagens = document.querySelectorAll(".grid img");

    imagens.forEach((img) => {

        img.addEventListener("click", () => {

            modal.style.display = "flex";
            fotoAmpliada.src = img.src;

        });

    });

    fechar.addEventListener("click", () => {

        modal.style.display = "none";

    });

    modal.addEventListener("click", (e) => {

        if(e.target === modal){

            modal.style.display = "none";

        }

    });

});

// Efeito de digitação

const textoTitulo = "Richard ❤️ Zélia";
let indiceTitulo = 0;

function digitarTitulo(){

    if(indiceTitulo < textoTitulo.length){

        document.getElementById("titulo").innerHTML +=
            textoTitulo.charAt(indiceTitulo);

        indiceTitulo++;

        setTimeout(digitarTitulo, 120);
    }

}

window.addEventListener("load", () => {

    digitarTitulo();

});

