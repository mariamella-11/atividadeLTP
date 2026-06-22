class ValidadorCadastro{
    validarNome(nome){
        if(nome.lenght < 3){
            throw new Error("Nome inválido")
        }
    }

    validarEmail(email){
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if(!emailRegex.test(email)){
            throw new Error("Email inválido")
        }
    }

    validarSenha(senha){
        if(senha.lenght < 8){
            throw new Error("Senha inválida")
        }
    }
    
}

