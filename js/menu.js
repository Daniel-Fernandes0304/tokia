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
