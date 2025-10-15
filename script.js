// elementos (gerais) //

const cartas = [];
let score = 0;
let maiorScore = 0;
let paresCompletos = [];
const containerTabuleiro = document.getElementsByClassName("container-cartas");
const containerPontuacao = document.getElementById("pontuacao");
const containerMaiorPontuacao = document.getElementById("maiorPontuacao");

const botaoNormal = document.getElementById("botao-normal");
const botaoIntermediario = document.getElementById("botao-intermediario");
const botaoDificil = document.getElementById("botao-dificil");

botaoNormal.addEventListener("click", () => criarTabuleiro(4));
botaoIntermediario.addEventListener("click", () => criarTabuleiro(8));
botaoDificil.addEventListener("click", () => criarTabuleiro(12));

// elementos (verificadores) //

const primeiraSelecionada = {
    nomeCarta: "",
    selecionada: false,
};
const segundaSelecionada = {
    nomeCarta: "",
    selecionada: false,
};
let primeiraCartaSelecionada;
let segundaCartaSelecionada;

let primeiroVerso;
let segundoVerso;

let verificadorSelecao = 0;

// dificuldade //

let dificuldadeEscolhida;

// criador para tabuleiro (pendente adicionar src de imagens) //

function criarBaralho(dificuldade) {
    if(dificuldade >= 4){
        cartas.push(
          {
            nome: "Capricornio",
            contador: 0,
            matched: false,
            fonteImagem: "assets/CartaCapricornio.png",
          },
          {
            nome: "Aquario",
            contador: 0,
            matched: false,
            fonteImagem: "assets/CartaAquario.png",
          },
          {
            nome: "Peixes",
            contador: 0,
            matched: false,
            fonteImagem: "assets/CartaPeixes.png",
          },
          {
            nome: "Aries",
            contador: 0,
            matched: false,
            fonteImagem: "assets/CartaAries.png",
          }
        );
    }
    if(dificuldade >= 8) {
        cartas.push(
          {
            nome: "Touro",
            contador: 0,
            matched: false,
            fonteImagem: "assets/CartaTouro.png",
          },
          {
            nome: "Gemeos",
            contador: 0,
            matched: false,
            fonteImagem: "assets/CartaGemeos.png",
          },
          {
            nome: "Cancer",
            contador: 0,
            matched: false,
            fonteImagem: "assets/CartaCancer.png",
          },
          {
            nome: "Leao",
            contador: 0,
            matched: false,
            fonteImagem: "assets/CartaLeao.png",
          }
        );
    }
    if(dificuldade >= 12){
        cartas.push(
          {
            nome: "Virgem",
            contador: 0,
            matched: false,
            fonteImagem: "assets/CartaVirgem.png",
          },
          {
            nome: "Libra",
            contador: 0,
            matched: false,
            fonteImagem: "assets/CartaLibra.png",
          },
          {
            nome: "Escorpiao",
            contador: 0,
            matched: false,
            fonteImagem: "assets/CartaEscorpiao.png",
          },
          {
            nome: "Sagitario",
            contador: 0,
            matched: false,
            fonteImagem: "assets/CartaSagitario.png",
          }
        );
    }
}

function criarTabuleiro(dificuldadeAtual) {
  
    score = 0;
    containerPontuacao.textContent = score;
    primeiraSelecionada.selecionada = false;
    segundaSelecionada.selecionada = false;
    primeiraCartaSelecionada = null;
    segundaCartaSelecionada = null;
    dificuldadeEscolhida = dificuldadeAtual;

    while (containerTabuleiro[0].firstChild) {
      containerTabuleiro[0].removeChild(containerTabuleiro[0].firstChild);
    }
    paresCompletos.length = 0;
    cartas.length = 0;
    criarBaralho(dificuldadeAtual);

    for(let i = 0;i < (dificuldadeAtual*2);i++){
        const indexAleatorio = Math.floor(Math.random() * cartas.length);

        const containerCarta = document.createElement('div');
        const imagemCarta = document.createElement('img');

        containerCarta.className = "carta";
        containerCarta.style.backgroundImage =
          'url("assets/fundoCarta.png")';


        imagemCarta.className = "carta-imagem";
        imagemCarta.alt = cartas[indexAleatorio].nome;
        imagemCarta.src = cartas[indexAleatorio].fonteImagem;    
        imagemCarta.onclick = function() {cartaEscolhida(this)};

        containerTabuleiro[0].appendChild(containerCarta);
        containerCarta.appendChild(imagemCarta);

        cartas[indexAleatorio].contador = cartas[indexAleatorio].contador + 1;

        if(cartas[indexAleatorio].contador == 2){
            cartas.splice(indexAleatorio, 1);
        }
    }
}

// funcao verificadora //

function disableAllClicks() {
  const allImgs = document.querySelectorAll("img");
  allImgs.forEach((img) => {
    img.style.pointerEvents = "none";
  });
}

function enableAllClicks() {
  const allImgs = document.querySelectorAll("img");
  allImgs.forEach((img) => {
    img.style.pointerEvents = "auto";
  });
}

function cartaEscolhida(imagem) {
  disableAllClicks();

  if (primeiraSelecionada.selecionada === false) {
    primeiraSelecionada.nomeCarta = imagem.alt;
    primeiraSelecionada.selecionada = true;

    primeiraCartaSelecionada = imagem;
    primeiraCartaSelecionada.onclick = null;
    primeiroVerso = imagem.parentElement;

    primeiraCartaSelecionada.style.animation =
      "virarImagem 0.3s linear forwards";
    primeiroVerso.style.animation = "virarVerso 0.3s linear forwards";

    imagem.style.opacity = 1;

    setTimeout(() => {
      enableAllClicks();
      primeiraCartaSelecionada.onclick = null;
    }, 300);

    return;
  }
  if (primeiraSelecionada.selecionada === true) {
    segundaSelecionada.nomeCarta = imagem.alt;
    segundaSelecionada.selecionada = true;

    segundaCartaSelecionada = imagem;
    segundoVerso = imagem.parentElement;

    segundaCartaSelecionada.style.animation =
      "virarImagem 0.3s linear forwards";
    segundoVerso.style.animation = "virarVerso 0.3s linear forwards";

    imagem.style.opacity = 1;

    if (primeiraSelecionada.nomeCarta === segundaSelecionada.nomeCarta) {
      score = score + 100;
      primeiroVerso.style.boxShadow = "1px 1px 20px #36914d";
      segundoVerso.style.boxShadow = "1px 1px 20px #36914d";
      containerPontuacao.textContent = score;
      segundaCartaSelecionada.onclick = null;
      paresCompletos.push(imagem.alt);
      primeiraSelecionada.selecionada = false;
      segundaSelecionada.selecionada = false;
      primeiraCartaSelecionada = null;
      segundaCartaSelecionada = null;
      if(paresCompletos.length == dificuldadeEscolhida && score > maiorScore){
        maiorScore = score;
      }
      containerMaiorPontuacao.textContent = maiorScore;

      enableAllClicks();
    } else {
      setTimeout(() => {
        primeiraCartaSelecionada.style.animation = "none";
        primeiroVerso.style.animation = "none";
        segundaCartaSelecionada.style.animation = "none";
        segundoVerso.style.animation = "none";

        void primeiraCartaSelecionada.offsetHeight;
        void primeiroVerso.offsetHeight;
        void segundaCartaSelecionada.offsetHeight;
        void segundoVerso.offsetHeight;

        primeiraCartaSelecionada.style.animation =
          "virarImagemReverso 0.3s linear forwards";
        primeiroVerso.style.animation =
          "virarVersoReverso 0.5s linear forwards";
        segundaCartaSelecionada.style.animation =
          "virarImagemReverso 0.3s linear forwards";
        segundoVerso.style.animation = "virarVersoReverso 0.5s linear forwards";

        primeiraCartaSelecionada.onclick = function () {
          cartaEscolhida(this);
        };
        primeiraCartaSelecionada.style.opacity = 0;
        segundaCartaSelecionada.style.opacity = 0;
        score = score - 5;
        containerPontuacao.textContent = score;
        primeiraSelecionada.selecionada = false;
        segundaSelecionada.selecionada = false;
        primeiraCartaSelecionada = null;
        segundaCartaSelecionada = null;

        enableAllClicks();
      }, 1000);
    }
  }
}
