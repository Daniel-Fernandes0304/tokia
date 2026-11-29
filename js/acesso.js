// Validacao simples do login e do cadastro.
// E um prototipo: nenhum dado e enviado nem salvo.

let formLogin = document.getElementById("form-login");
let formCadastro = document.getElementById("form-cadastro");
let mensagem = document.getElementById("mensagem");

// Mostra o erro embaixo do formulario
function mostrarErro(texto) {
  mensagem.textContent = texto;
  mensagem.hidden = false;
}

// Tela de login
if (formLogin) {
  formLogin.addEventListener("submit", function (evento) {
    evento.preventDefault();

    let email = document.getElementById("email").value.trim();
    let senha = document.getElementById("senha").value;

    if (email === "" || senha === "") {
      mostrarErro("Preencha o e-mail e a senha.");
    } else if (!email.includes("@")) {
      mostrarErro("Digite um e-mail válido.");
    } else {
      window.location.href = "visao-geral.html";
    }
  });

  document.getElementById("esqueci").addEventListener("click", function () {
    mostrarErro("A recuperação de senha não faz parte do protótipo.");
  });
}

// Tela de cadastro
if (formCadastro) {
  formCadastro.addEventListener("submit", function (evento) {
    evento.preventDefault();

    let nome = document.getElementById("nome").value.trim();
    let email = document.getElementById("email").value.trim();
    let squad = document.getElementById("squad").value;
    let papel = document.getElementById("papel").value;
    let senha = document.getElementById("senha").value;
    let confirma = document.getElementById("confirma").value;
    let termos = document.getElementById("termos").checked;

    if (nome === "" || email === "" || senha === "") {
      mostrarErro("Preencha o nome, o e-mail e a senha.");
    } else if (!email.includes("@")) {
      mostrarErro("Digite um e-mail válido.");
    } else if (squad === "" || papel === "") {
      mostrarErro("Selecione a squad e o papel.");
    } else if (senha.length < 8) {
      mostrarErro("A senha precisa ter no mínimo 8 caracteres.");
    } else if (senha !== confirma) {
      mostrarErro("As senhas não são iguais.");
    } else if (!termos) {
      mostrarErro("Aceite os termos de uso para continuar.");
    } else {
      window.location.href = "visao-geral.html";
    }
  });
}
