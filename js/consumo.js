// Busca e filtros da tabela de consumo

let busca = document.getElementById("busca");
let filtroSolucao = document.getElementById("filtro-solucao");
let filtroTipo = document.getElementById("filtro-tipo");
let linhas = document.querySelectorAll("#tabela-consumo tbody tr");

// Coloca o ponto de milhar: 2510 vira 2.510
function formatar(valor) {
  return valor.toLocaleString("pt-BR");
}

function filtrar() {
  let texto = busca.value.toLowerCase();
  let chamadas = 0;
  let tokens = 0;
  let custo = 0;
  let fora = 0;
  let quantidade = 0;

  for (let linha of linhas) {
    let solucao = linha.cells[0].textContent;
    let cliente = linha.cells[1].textContent;
    let passou = true;

    // a linha so aparece se passar nos tres filtros
    if (!(solucao + " " + cliente).toLowerCase().includes(texto)) passou = false;
    if (filtroSolucao.value !== "" && filtroSolucao.value !== solucao) passou = false;
    if (!cliente.startsWith(filtroTipo.value)) passou = false;

    linha.hidden = !passou;

    if (passou) {
      // os numeros estao nos atributos data- do HTML
      chamadas += Number(linha.dataset.chamadas);
      tokens += Number(linha.dataset.tokens);
      custo += Number(linha.dataset.custo);
      fora += Number(linha.dataset.fora);
      quantidade++;
    }
  }

  document.getElementById("total-chamadas").textContent = formatar(chamadas);
  document.getElementById("total-tokens").textContent = tokens.toFixed(1).replace(".", ",") + " M";
  document.getElementById("total-custo").textContent = "R$ " + formatar(custo);
  document.getElementById("total-fora").textContent = "R$ " + formatar(fora);
  document.getElementById("quantidade").textContent = quantidade + " de " + linhas.length + " linhas";
}

busca.addEventListener("input", filtrar);
filtroSolucao.addEventListener("change", filtrar);
filtroTipo.addEventListener("change", filtrar);
