## O que o Nodejs

- É um ambiente que permite executar, o código JavaScript, fora do navegador. 
- Antes dele, só conseguiamos executar código JavaScript dentro do navegador _Motores Javascript_
- Todo navegador possui um motor JavaScript (JavaScript Enginer).
- Esse motor converte o código JavaScript, em código de máquina ( `Código Binário` ) e o executa (Compilação) - **V8 Enginer**
- O motor mais popular é o **V8**, que é usado do Google Chrome.
- Ele tambem é usado no Node.js

```
Curiosidade : 
- O FireFox usa o SpiderMonkey Enginer
- O Safari usa o JavaScriptCore Enginer
    
```


### **Diferenças entre as Engines**

- Todas as engines mais populares executam o código da mesma forma, pois elas seguem o **ECMAScript**
    - O ECMAScript é como se fosse um contrato que todas elas seguem.
    - SpiderMonkey ( Firefox ), JavaScriptCore ( Safari ), V8 ( Chrome & Node.js )
- Entretanto, cada uma possui particularidades que podem afetar o desempenho e uso de memória
    - A V8, por exemplo, possui **Just-In-Time compilation ( JIT )**, o que a torna a engine mais rápida de todas


---

### Particularidades de cada Ambiente

- Embora usem a mesma JavaScript Engine, o Chrome e o Node.js adicionam "apetrechos” diferentes.

**Google Chrome**

- Possibilidade de manipular a DOM ( Document Object Model ), por meio do objeto document
- Possibilidade de  acessar informações do Navegador com o objeto window

**Node.js**

- Possibilidade de criar um servidor HTTP ( APIs )
- Possibilidade de manipular arquivos do Sistema Operacional ( Criar, Ler,  Editar, Deletar ) CRUD ( Create, Read, Update, Delete )

```
👉🏼 Ambos nos dão a possibilidade de executar código assíncrono !

```

### Recapitulando…

- O Node.js é um ambiente que permite executarmos código JavaScript em um computador
- Ele usa. mesma JavaScript Engine que o Chrome ( V8 Engine )
- Ele, assim como o Chrome, adiciona novas funcionalidades á JavaScript Engine
- Podemos usá-lo para criar APIs ( Servidores Web )

### Como o Node.js Funciona ?

- Possui apenas um núcleo para realizar operações  ( Single Threaded )
- Suporta várias operações simultâneas ( non-blocking )


---


1. A Mesa 1  e  Mesa 2   seria o Client - *Cliente solicitando o pedido (Requisição )*
2.  Digamos que á   Cozinha    é JavaScript Engine - *Cozinha do Restaurante*
3. A bolinha 🟢  seria o Núcleo ( *Single Threaded* ) - *Garçon* 

A metáfora do restaurante para explicar o funcionamento do Node.js geralmente envolve a ideia de que o garçom (representando o event loop) recebe os pedidos dos clientes (as requisições) e os leva para a cozinha (a JavaScript Engine). Enquanto a cozinha prepara os pedidos (operações assíncronas), o garçom pode continuar atendendo outros clientes, permitindo que o restaurante (Node.js) funcione de maneira eficiente, mesmo com um único garçom (single-threaded). A explicação não foi completa e não abordou a parte crucial da operação assíncrona.

O Node.js, ele roda Assíncrono, ou sejasddslkssdsdssdsss ele é um Non-Blocking, apesar de usar somente um Núcleo.

Por exemplo : Quando é solicitado uma requisição,  o Node leva e a processa, enquanto está sendo processado a 1 requisição, o Node vai buscar outras requisições, contudo quando a 1 requisição estiver pronta, ele entrega ao Client, e a 2 estiver pronta, ele faz o mesmo, entrega ao seu Solicitante ( Client ) .

Ou seja o Node ( Núcleo ), não para, não é bloqueado, buscando e entregando requisições.

### Recapitulando…

- O Node.js consegue executar várias operações ao mesmo tempo usando o seu único núcleo.
- Em linguagem como `Java` e `C#`, um núcleo é criado para cada requisição.

---

### Vantagens  & Desvantagens do Node.js

Vantagens

- Baixo uso de memória, pois contem apenas um núcleo.
- Alta perfomance ( V8 Engine )
- Escalabilidade, pois consegue lidar com várias requisições ao mesmo tempo.
- Grande ecossistema, comunidade ativa, e presença no mercado.

Desvantagens

- Não é ideal para operações que exigem alto uso de CPU.
    - Operações matemáticas, processamento de imagens, criptografia, machine learning …
    
1. ***Baixo custo com memória :*** Node.js utiliza apenas um núcleo, resultando em menor uso de memória. isso o torna mais econômico em comparação com frameworks que utilizam múltiplos núcleos, como por exemplo, o `.Net` 
2. Alta Performance :  O Node.js opera com o V8 Engine, a mesma que o Google Chrome utiliza, que é conhecida pela sua velocidade devida a sua compilação Just-In-Time ( JIT ).
3. Escalabilidade : Apesar de possuir apenas um Núcleo, o Node.js pode processar Múltiplas operações simultaneamente, o que contribui para a sua escalabilidade.
4. Grande Ecossistema : O Node.js possui uma comunidade ativa, e um vasto ecossistema de módulos disponível via NPM ( Node Package Manager )


```
Node é um ambiente, que permite executar código JS, fora do navegador, Ele possui apenas um núcleo (Single-Threaded), entretanto ele suporta várias operações simulltâneas, ou seja ele é (non-blocking)

```



