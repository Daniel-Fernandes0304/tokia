// Reconhecer alertas e salvar as regras
// (lerReconhecidos e atualizarContador estao no menu.js)

let listaResolvidos = document.getElementById("resolvidos");
let alertas = document.querySelectorAll(".alerta");

// Passa o alerta para a lista de resolvidos
function resolver(alerta) {
  let item = document.createElement("div");
  let bolinha = document.createElement("i");
  let titulo = document.createElement("span");
  let quando = document.createElement("span");

  titulo.textContent = alerta.querySelector("h3").textContent;
  quando.textContent = "agora";
  quando.className = "pequeno";
  item.className = "resolvido";

  item.append(bolinha, titulo, quando);
  listaResolvidos.prepend(item);
  alerta.remove();
}

// Mostra o aviso quando nao sobra nenhum alerta
function verificarVazio() {
  let restantes = document.querySelectorAll(".alerta").length;
  document.getElementById("sem-alertas").hidden = restantes > 0;
}

for (let alerta of alertas) {
  // ja tinha sido reconhecido antes
  if (lerReconhecidos().includes(alerta.id)) {
    resolver(alerta);
    continue;
  }

  alerta.querySelector("button").addEventListener("click", function () {
    let reconhecidos = lerReconhecidos();
    reconhecidos.push(alerta.id);
    sessionStorage.setItem("reconhecidos", JSON.stringify(reconhecidos));

    resolver(alerta);
    atualizarContador();
    verificarVazio();
  });
}

verificarVazio();

document.getElementById("form-regras").addEventListener("submit", function (evento) {
  evento.preventDefault();
  document.getElementById("mensagem").textContent = "Regras salvas.";
});
