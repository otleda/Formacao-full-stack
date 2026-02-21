
# Node Assincrono e Sicrono

## Conceito de código Assincrono no Node.js

O Node.js, consegue executar várias operações simultaneamente, mesmo em um único núcleo de processamento.

. Conceito de código Assincrono :
 - O codigo assincrono, é aquele que leva um tempo para ser executado, e é tratado de forma diferente pelo `node.js`. comparação ao codigo sincrono. 


.1 CallStack : (Pilhas de Chamadas)
    - O callstack é a estrutura onde as operações do código são executadas sequencialmente (Sincrono), uma linha de cada vez. Quando uma função é chamada, ela é empilhada no callstack e, após a execução, é removida.


.2 Node API : 
    - Quando um código (assíncrono) é chamado, ele é enviado para Node API, aonde ele é tratado em segundo plano.


.3 Callback Queue : (Fila de retorno)
    - Ele armazena funções (callback), prontas para serem executadas apos a conclusao de operações assincronas.


.4 Event Loop : 
    - Ele fica monitorando o tempo todo a Call Stack, quando estiver vazia, , o Event Loop pega a primeira função da Callback Queue, e move para Call Stack para ser executada.


```js
const loginUser = (email, password) => {
    // Chamar DB, para verificar se os dados são válidos
    setTimeout(()=>{
        console.log("Usuário verificado no banco de dados ...")
        return {email};
    },3000);
};
    

// Usuarios
const user = loginUser("adelto@domain.com","password");
    
console.log(user);

/*
Resposta >_  

underfined
depois de 3 seg 
Usuário verificado no banco de dados ...

*/

```

vimos que como esse código e Assincrono, a resposta nao foi o que esperavamos.

acima estamos simulando uma busca no banco de dados, verificando se o email e senha , confere com o que foi solicitado via cliente.
porem, estamos usando como fiqticio a fn setTimeout() nativo do node, como se fosse uma fn de consulta de banco.

Porem temos umas das solucoes para resolvermos, um problema. 
Como nesse caso eu preciso que a CallStack espere ser tratados os dados na Api Node, e passar para a Callback, assim o Event loop, passe para CallStack executar.
dai conseguirmos ter a consultar e executar o codigo sicrono.
























