// Formulario de quota: atualiza o cartao da solucao escolhida e os totais

let formQuota = document.getElementById("form-quota");
let campoSolucao = document.getElementById("q-solucao");
let campoLimite = document.getElementById("q-limite");
let campoAviso = document.getElementById("q-aviso");
let mensagemQuota = document.getElementById("mensagem");
let cartoes = document.querySelectorAll(".quota");

function reais(valor) {
  return "R$ " + valor.toLocaleString("pt-BR");
}

// Escreve os dados da quota no cartao
function mostrarCartao(cartao, limite, aviso, acao) {
  let gasto = Number(cartao.dataset.gasto);
  let porcento = Math.round(gasto / limite * 100);
  let barra = cartao.querySelector(".barra div");
  let tag = cartao.querySelector(".tag");

  cartao.dataset.limite = limite;
  cartao.querySelector(".gasto").textContent = reais(gasto) + " de " + reais(limite);
  cartao.querySelector(".usado").textContent = porcento + "%";
  cartao.querySelector(".regra").textContent = "Aviso em " + aviso + "% · Ao chegar em 100%: " + acao;
  cartao.querySelector(".barra span").style.left = aviso + "%";
  barra.style.width = porcento + "%";

  if (porcento >= aviso) {
    barra.className = "laranja";
    tag.className = "tag laranja";
    tag.textContent = "Acima de " + aviso + "%";
  } else {
    barra.className = "";
    tag.className = "tag verde";
    tag.textContent = "Dentro do limite";
  }
}

// Soma as quotas e atualiza os numeros do topo
function mostrarTotais() {
  let limite = 0;
  let gasto = 0;

  for (let cartao of cartoes) {
    limite += Number(cartao.dataset.limite);
    gasto += Number(cartao.dataset.gasto);
  }

  document.getElementById("total-limite").textContent = reais(limite);
  document.getElementById("total-gasto").textContent = reais(gasto);
  document.getElementById("total-livre").textContent = reais(limite - gasto);
}

formQuota.addEventListener("submit", function (evento) {
  evento.preventDefault();

  let limite = Number(campoLimite.value);
  let aviso = Number(campoAviso.value);
  let acao = document.querySelector("input[name='acao']:checked").value;

  for (let cartao of cartoes) {
    if (cartao.dataset.solucao === campoSolucao.value) {
      mostrarCartao(cartao, limite, aviso, acao);
    }
  }

  mostrarTotais();
  mensagemQuota.textContent = "Quota salva.";
});
