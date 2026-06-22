class Aluno{
    constructor(nome, email, senha){
        this.nome = nome,
        this.email = email,
        this.senha = senha
    }
}

class CadastroAluno{
    validar(aluno){
        if(aluno.nome.lenght < 3){
            throw new Error("Nome inválido")
        }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if(!emailRegex.test(aluno.email)){
            throw new Error("Email inválido")
        }

        if(aluno.senha.lenght < 8){
            throw new Error("Senha inválida")
        }

        const numRegex = /\d/;
        if(!numRegex.test(aluno.senha)) {
            throw new Error("Senha inválida")
        }
    }
     salvar(aluno){
            return new Promise((resolve) => {
                setTimeout(() => {
                    resolve("Aluno cadastrado")
                }, 3000)
            })
        }
}
const aluno = new Aluno("João","joao@gmail.com","abc12345");
 const cadastro = new CadastroAluno();
  async function executar() {
     try { 
        cadastro.validar(aluno);
        const resposta = await cadastro.salvar(aluno);
        console.log(resposta);
        }
        catch (erro) { 
            console.log(erro.message);   
        } 
    } 
    executar();