const loginUser = (email, password) => {
    // Chamar DB, para verificar se os dados são válidos
    setTimeout(()=>{
        console.log("fiquei 3 segundos ...")
        return {email};
    },3000);
};
    

// Usuarios
const userL = loginUser("adelto@domain.com","password");
    
console.log(userL);


/* 
Resposta >_  

underfined
depois de 3 seg 
Usuário verificado no banco de dados ...

*/

/*
Bom como ja virmos em aulas anterior:

CallStack 
Callback Queue
Node Api
Event Loop

.. 
asimm que rodar o arquivo index.js, nesse exemplo, o Node executa Fn 
Main()

dentro da *CallStack*, roda a fn loginUser(), 
já indetifica que tem uma fn assincrona, ja popula ela dentro da *Api Node*..
enquanto isso a *Callstack* continua trabalhando, executa na sequencia a variavel user, que esta recebendo a fun LoginUser() passando os parametros.
e execulta o metodo log(), no terminal

    >_
    .1 - resposta : indefined

durante o processo da callStack, a Api node, em segudo plano esta executando fn loginUser(), passando ela para outro estágio
*Callback Queue*

no entando temos o *Event Loop*, observando a Callstack se ja esta vazia, para popular a fn loginUser(), e assim executa-la
com a resposta no terminal

    >_
    .2 - respota : Usuário verificado no banco de dados ...
    
depois de 3 seg.


*/

const newloginUser = (email, password, onSucess, onError) => {
    
    setTimeout(()=>{
        const err = false;
        
        if(err){
            return onError("Error na conexão ao DB...", err)
        }
        console.log("---------------------------------------")
        console.log("Usuário verificado no banco de dados ...")
        onSucess({email, password});
    },3000);
};
    

// Usuario logando
const logUser = newloginUser("adelto@domain.com","0309243", (user) => {
    console.log("Usuário logado com sucesso !!!")
    console.log(user);
},
    (err) => {
        console.log(err)
    }
);
    





