// Validacao simples do login e do cadastro.
// E um prototipo: nenhum dado e enviado para um servidor.
// O usuario criado fica guardado so nesta aba (sessionStorage),
// e some quando a aba e fechada. A senha nao e guardada.

let formLogin = document.getElementById("form-login");
let formCadastro = document.getElementById("form-cadastro");
let mensagem = document.getElementById("mensagem");

// Conta de exemplo que ja vem pronta para o login unico
let contaLoginUnico = {
  nome: "Ana Lima",
  email: "ana.lima@empresa.com.br",
  squad: "Squad Alfa",
  papel: "Tech lead"
};

// Mostra o erro embaixo do formulario
function mostrarErro(texto) {
  mensagem.textContent = texto;
  mensagem.hidden = false;
}

// Guarda quem entrou e abre o painel
function entrar(usuario) {
  sessionStorage.removeItem("reconhecidos");
  sessionStorage.setItem("usuario", JSON.stringify(usuario));
  window.location.href = "visao-geral.html";
}

// Descobre quem esta entrando pelo e-mail
function buscarUsuario(email) {
  let textoConta = sessionStorage.getItem("conta");

  // e a conta criada nesta aba
  if (textoConta !== null) {
    let conta = JSON.parse(textoConta);
    if (conta.email.toLowerCase() === email.toLowerCase()) {
      return conta;
    }
  }

  // sem conta: monta o nome pelo e-mail (ana.lima@empresa.com vira Ana Lima)
  let partes = email.split("@")[0].replace(/[._-]+/g, " ").trim().split(" ");
  let nome = "";

  for (let parte of partes) {
    nome += parte.charAt(0).toUpperCase() + parte.slice(1) + " ";
  }
  return { nome: nome.trim() || "Usuário", email: email, squad: "Squad Alfa", papel: "Tech lead" };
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
      entrar(buscarUsuario(email));
    }
  });

  // Login unico: sem e-mail digitado, entra com a conta de exemplo
  document.getElementById("login-unico").addEventListener("click", function () {
    let email = document.getElementById("email").value.trim();

    if (email === "" || email === contaLoginUnico.email) {
      entrar(contaLoginUnico);
    } else if (!email.includes("@")) {
      mostrarErro("Digite um e-mail válido.");
    } else {
      entrar(buscarUsuario(email));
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
      let usuario = { nome: nome, email: email, squad: squad, papel: papel };
      sessionStorage.setItem("conta", JSON.stringify(usuario));
      entrar(usuario);
    }
  });
}
