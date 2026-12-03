function cadastrarUsuario(event) {

    event.preventDefault();

    let nomeDigitado = document.getElementById("nome").value;
    let emailDigitado = document.getElementById("email").value;
    let senhaDigitada = document.getElementById("senha").value;
    let confirmarSenhaDigitada = document.getElementById("confirmarSenha").value;
    let rgDigitado = document.getElementById("rg").value;
    let cpfDigitado = document.getElementById("cpf").value;
    let enderecoDigitado = document.getElementById("endereco").value;
    let cepDigitado = document.getElementById("cep").value;
    let cidadeDigitada = document.getElementById("cidade").value;
    let estadoDigitado = document.getElementById("estado").value;
    let paisDigitado = document.getElementById("pais").value;
    let dataNascimentoDigitada = document.getElementById("dataNascimento").value;

    if (senhaDigitada != confirmarSenhaDigitada) {
        alert("As senhas não são iguais! Por favor, digite novamente.");
        return;
    }

    let listaDeUsuarios = JSON.parse(localStorage.getItem("usuarios") || '[]');

    let novoUsuario = {
        nome: nomeDigitado,
        email: emailDigitado,
        senha: senhaDigitada,
        rg: rgDigitado,
        cpf: cpfDigitado,
        endereco: enderecoDigitado,
        cep: cepDigitado,
        cidade: cidadeDigitada,
        estado: estadoDigitado,
        pais: paisDigitado,
        dataNascimento: dataNascimentoDigitada
    };

    listaDeUsuarios.push(novoUsuario);

    localStorage.setItem("usuarios", JSON.stringify(listaDeUsuarios));

    alert("Cadastro realizado com sucesso na Frutas Cítricas!");

    event.target.reset();
}
