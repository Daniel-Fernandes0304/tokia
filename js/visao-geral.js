// O prototipo so tem dados do mes atual
let periodo = document.getElementById("periodo");

periodo.addEventListener("change", function () {
  if (periodo.value !== "Este mês") {
    alert("O protótipo só tem dados do mês atual.");
    periodo.value = "Este mês";
  }
});
