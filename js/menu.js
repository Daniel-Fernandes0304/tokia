// Usado em todas as telas do painel.
// Mostra a quantidade de alertas ativos.
// Os alertas reconhecidos ficam guardados ate fechar a aba.

function lerReconhecidos() {
  let texto = sessionStorage.getItem("reconhecidos");

  if (texto === null) {
    return [];
  }
  return JSON.parse(texto);
}

function atualizarContador() {
  let reconhecidos = lerReconhecidos();
  let ativos = 3 - reconhecidos.length;
  let atencao = 2;

  // alerta1 e alerta2 sao de atencao
  if (reconhecidos.includes("alerta1")) atencao--;
  if (reconhecidos.includes("alerta2")) atencao--;

  for (let item of document.querySelectorAll(".qtd-alertas")) {
    item.textContent = ativos;
  }
  for (let item of document.querySelectorAll(".qtd-atencao")) {
    item.textContent = atencao;
  }
}

atualizarContador();

// No celular, rola o menu ate o item da tela atual
let menu = document.querySelector(".menu nav");
menu.scrollLeft = document.querySelector(".ativo").offsetLeft - 16;

// Mostra os dados de quem entrou
let textoUsuario = sessionStorage.getItem("usuario");

if (textoUsuario !== null) {
  let usuario = JSON.parse(textoUsuario);

  // iniciais: primeira letra do primeiro e do ultimo nome
  let nomes = usuario.nome.split(" ");
  let iniciais = nomes[0][0];
  if (nomes.length > 1) {
    iniciais += nomes[nomes.length - 1][0];
  }

  document.getElementById("nome-usuario").textContent = usuario.nome;
  document.getElementById("papel-usuario").textContent = usuario.papel;
  document.getElementById("iniciais").textContent = iniciais.toUpperCase();

  for (let item of document.querySelectorAll(".nome-squad")) {
    item.textContent = usuario.squad;
  }

  // so existe na tela de alertas: "Squad Beta" vira "#squad-beta"
  let canal = document.getElementById("canal-slack");
  if (canal) {
    canal.textContent = "#" + usuario.squad.toLowerCase().replace(" ", "-");
  }
}

// Ao sair, esquece quem estava usando o painel
document.getElementById("sair").addEventListener("click", function () {
  sessionStorage.removeItem("usuario");
  sessionStorage.removeItem("reconhecidos");
});
