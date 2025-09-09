function validarFormulario() {
    const nomeRegex = /^[a-zA-Z\s]+$/
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    const cpfRegex = /^\d{3}\.\d{3}\.\d{3}\-\d{2}$/


    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const cpf = document.getElementById("cpf").value;
    const salario = document.getElementById("salario").value;


    if (!nomeRegex.test(nome)) {
        alert("Nome invalido. Use apenas letras e espaços");
        return false;
    }
    if (!cpfRegex.test(cpf)) {
        alert("Cpf invalido!");
        return false;
    }
    if (!emailRegex.test(email)) {
        alert("E-mail invalido. Insira um e-mail valido.");
        return false;
    }
    if (salario < 0) {
        alert("Digite um valor valido no salario");
        return false;
    }


    return true;
}