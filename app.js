//let titulo = document.querySelector("h1");
//titulo.innerHTML = "Jogo do número secreto";

//let paragrafo = document.querySelector("p");
//paragrafo.innerHTML = "Escolha um número entre 1 a 10";
let listaDeNumerosSorteados = [];
let numeroLimite = 10;
let numero_secreto = gerarNumeroAleatorio();
let tentativas = 1;

function exibirTextoNaTela(tag, texto) {
  const campo = document.querySelector(tag);
  campo.innerHTML = texto;
  // Evita erro se a lib não carregar
  if (window.responsiveVoice?.speak) {
    responsiveVoice.speak(texto, "Brazilian Portuguese Female", { rate: 1.2 });
  }
}

function exibirMensagemInicial() {
  exibirTextoNaTela("h1", "Jogo do número secreto");
  exibirTextoNaTela("p", `Escolha um número entre 1 e ${numeroLimite}`);
}
exibirMensagemInicial();

function verificarChute() {
  const chute = Number(document.querySelector("input").value);
  if (!chute) return;

  if (chute === numero_secreto) {
    exibirTextoNaTela("h1", "Acertou!");
    const palavraTentativa = tentativas > 1 ? "tentativas" : "tentativa";
    const mensagensTentativas = `Você descobriu o número secreto com ${tentativas} ${palavraTentativa}!`;
    exibirTextoNaTela("p", mensagensTentativas);
    document.getElementById("reiniciar").disabled = false; 
  } else {
    if (chute > numero_secreto) {
      exibirTextoNaTela("p", "O número secreto é menor!");
    } else {
      exibirTextoNaTela("p", "O número secreto é maior!");
    }
    tentativas++;
    limparCampo();
  }
}

function gerarNumeroAleatorio() {
  const numeroEscolhido = Math.floor(Math.random() * numeroLimite) + 1;
  const quantidadeDeElementosNaLista = listaDeNumerosSorteados.length; 

  if (quantidadeDeElementosNaLista === 3) {
    listaDeNumerosSorteados = [];
  }

  if (listaDeNumerosSorteados.includes(numeroEscolhido)) {
    return gerarNumeroAleatorio();
  } else {
    listaDeNumerosSorteados.push(numeroEscolhido);
    return numeroEscolhido;
  }
}

function limparCampo() {
  const input = document.querySelector("input");
  if (input) {
    input.value = "";
    input.focus();
  }
}

function reiniciarJogo() {
  numero_secreto = gerarNumeroAleatorio();
  tentativas = 1;
  exibirMensagemInicial();
  limparCampo();
  document.getElementById("reiniciar").disabled = true; 
}
