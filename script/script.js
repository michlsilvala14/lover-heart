
let esquerda = document.getElementById("seta-esquerda");
let direita = document.getElementById("seta-direita");
let imagem = document.getElementById("imagem");

let contador = 0

function mudarImg() {
    contador++
    if (contador == 1) {
        imagem.src = "./assets/wink.png";
    } else if (contador == 2) {
        imagem.src = "./assets/piscando-o-rosto.png";
    } else if (contador == 3) {
        imagem.src = "./assets/abraco.png";
    }else if(contador == 4){
        imagem.src = "./assets/emoji.png";
    }else if(contador == 5){
        imagem.src = "./assets/legal.png";
    }else if(contador == 6){
        imagem.src = "./assets/engracado.png";
    }else if(contador == 7){
        imagem.src = "./assets/festa.png";
    }else if(contador == 8){
        imagem.src = "./assets/apaixonado.png";
        contador = 0
    }
    
}
