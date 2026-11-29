// Mostra so as chamadas fora do escopo
let soFora = document.getElementById("so-fora");
let chamadas = document.querySelectorAll("#tabela-chamadas tbody tr");

soFora.addEventListener("change", function () {
  for (let chamada of chamadas) {
    let foraDoEscopo = chamada.classList.contains("fora-escopo");
    chamada.hidden = soFora.checked && !foraDoEscopo;
  }
});

// Muda a explicacao conforme a opcao escolhida
let opcoes = document.querySelectorAll("input[name='escopo']");
let explicacao = document.getElementById("explicacao");

for (let opcao of opcoes) {
  opcao.addEventListener("change", function () {
    if (opcao.value === "registrar") {
      explicacao.textContent = "A chamada segue normalmente e aparece como desperdício nos relatórios.";
    } else if (opcao.value === "avisar") {
      explicacao.textContent = "O usuário recebe um aviso de que o pedido não faz parte da finalidade da solução. A chamada ainda é registrada.";
    } else {
      explicacao.textContent = "A chamada é barrada antes de gastar tokens.";
    }
  });
}
