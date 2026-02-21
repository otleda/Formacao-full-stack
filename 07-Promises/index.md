# Funções Assincronas

## Temos _3_ maneiras de tratarmos `fn` Assíncronas.

```
- Fn() Callbacks
- Promises, then, catch
- Async Await

```

Para resolver uns problema com as funções `Assincrono`, a primeira solução criada fui as `funções callbacks`, como o exemplos abaixo:

```js
// Função Assícrona

const userLogin = (email, password) => {
    setTimeout(() => {
        return {email, password};
    },3000);
};


//User
const user = userLogin({"adto@domain.com", "02465433"});

/*
R: underfined
*/
```

### 1. Funções Callback

Exemplo abaixo usando funções callback

```js
// Função Assícrona, passando Fn Callback

const userLogin = (email, password, onSucess, onError) => {
  setTimeout(() => {
    if (err) {
      return onError("Erro na conexao do Banco...", err);
    }
    console.log("Usuário logando com Sucesso ...");
    onSucess({ email, password });
  }, 3000);
};

//User
const user = userLogin("adto@domain.com", "0123456", (user) => {
  console.log(user);
});

/*
 R: { email: 'adto@domain.com', password: '0123456' }
*/
```

### 2. Promises

As `Promises`, venho facilitar a sintax e entedimento das callbacks encadeadas. junto da `then()`, `catch()`.
A Promises, vai passar dois parâmentros ( resolver = Resolvido, reject = Rejeitado ).

```js
// Usando Promise
const loginUser = (email, password) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const err = false;
      if (err) {
        return reject("Conexão ao banco negado ...", err);
      }
      resolve({ email, password });
    }, 3000);
  });
};

const user = loginUser("adto@domain.com", "0123456")
  .then((user) => {
    console.log("Usuário logado com Sucesso ...");
    console.log("Dados do Usuario : " user);
  })
  .catch((errMenage) => {
    console.log(errMensage);
  });
```
