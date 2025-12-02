document.getElementById("formCadastro").addEventListener("submit", function(event) {
    event.preventDefault();

    let nome = document.getElementById("nome").value.trim();
    let email = document.getElementById("email").value.trim();
    let usuario = document.getElementById("usuario").value.trim();
    let senha = document.getElementById("senha").value.trim();
    let confirmarSenha = document.getElementById("confirmarSenha").value.trim();
    let mensagem = document.getElementById("mensagem");
    mensagem.style.color = "red";

    mensagem.style.dislay = "none"
    mensagem.class.name = ""

    // 1) Campos vazios
    if (!nome || !email || !usuario || !senha || !confirmarSenha) {
        
        if(senha.length >= 8){
            //seguir lógiva
            
        }else{
            mensagem.textContent = "Erro: A senha deve possuir pelo menos 8 dígitos.";
         mensagem.classList.add("erro")
        mensagem.style.display = "block"
        }
    }else{
        mensagem.textContent = "Erro: favor preencher os campos corretamente";
        mensagem.classList.add("erro")
        mensagem.style.display = "block"
    }


    





    // 2) E-mail válido
    let regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexEmail.test(email)) {
        mensagem.textContent = "Erro: Insira um endereço de E-mail válido.";
         mensagem.classList.add("erro")
        mensagem.style.display = "block"
        return;
    }

    // 3) Senha mínima de 8 dígitos
    if (senha.length < 8) {
        
        return;
    }

    // 4) Confirmação de senha
    if (senha !== confirmarSenha) {
        mensagem.textContent = "As senhas não coincidem.";
         mensagem.classList.add("erro")
        mensagem.style.display = "block"
        return;
    }

    // 5) Sucesso
    mensagem.style.color = "green";
    mensagem.textContent = "Sucesso: Cadastro realizado!";
     mensagem.classList.add("erro")
     mensagem.style.display = "block"
});





if(!nome){
    if(senha.length >= 8){

    }
}