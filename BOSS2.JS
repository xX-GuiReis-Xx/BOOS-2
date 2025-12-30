let resultado = [
calculo (16,8),
calculo (20,3),
calculo (62,30),
calculo (72,20),
calculo (94,22),
calculo (98,10),
calculo (130,15),
]
console.log("O resultado desse calculo e " + resultado)

 function calculo (vitoria, derrota){
  let somatorio = vitoria - derrota
 return  somatorio
}

let jogador = "jogador7 ";
let vitoria = 115;
let level = "";

let jogadores = [
  {nome: "jogador1", vitoria : 8 },
  {nome: "jogador2", vitoria : 17 },
  {nome: "jogador3", vitoria : 32 },
  {nome: "jogador4", vitoria : 52 },
  {nome: "jogador5", vitoria : 72 },
  {nome: "jogador6", vitoria : 88},
  {nome: "jodador7", vitoria : 115},
]

if (vitoria <=10){
  level = "Ferro"
 
}else if (vitoria >= 11 && vitoria <= 20){ 
  level = "Bronze"

}else if (vitoria >= 21 && vitoria <= 50){
  level = "Prata"

}else if (vitoria >= 51 && vitoria <= 80){
  level = "ouro"

}else if (vitoria >= 81 && vitoria <= 90){
  level = "Diamante"

}else if (vitoria >= 91 && vitoria <= 100){
  level = "Lendario"

}else if (vitoria >= 101){
  level = "Imortal"

}

console.log("O jogador 7 tem o saldo de " + vitoria + " vitorias, e esta no level " + level)