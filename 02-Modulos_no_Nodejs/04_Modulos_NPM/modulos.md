# Modulos NPM

## NPM *(Node Package Manage)*

- O NPM é um repositório globlal, que contém módulos feito pela comunidade.

- Esses módulos quando instalados, são armazenado na pasta __node_modules__.

- Todos os módulos instalados são indentificados no arquivo __package.json__.
    - Para criar o package.json, usamos o comando `npm init`
    - Ele é como se fosse um contrato do nosso projeto com Node.js.

```js
Obs: Podemos nos refererir os Módulos, como Bibliotecas ou Depedências.

💡 Não podemos subir a pasta `node_modules`, para qualquer servidor, por exemplo github.
pois, seus arquivos são extremamente pesados. para solucuinar esse problema, nós Devs apontamos a pasta node_modules, para o arquivo .gitignore
para que seja utilzada as depedencias durante o precesso de desenvolvimento.

```

Exemplo:

.1 no seu terminal digite:

```
npm init -y // a flag y já da ok durante o processo opcional.

```

como seria seu package.json.
```
{
  "name": "04_modulos_npm",
  "version": "1.0.0",
  "description": "",
  "license": "MIT",
  "author": "Adelto Oliveira",
  "type": "commonjs",
  "main": "index.js",
  "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1"
  }
}

```

.2 Cria um arquivo .gitignore, e adiciona a pasta node_modules


arquivo .gitignore 
```
/node_modules

```


```
💡 JSON : (JavaScript Object Notation)

JavaScript Object Notation, é o formato de troca de dados.
JSON é um formato que se tornou popular entre os Desenvolvedores, por ter um texto legível para humanos, é leve e requer menos codificação, e processa bem rapidamente uma vez que não requer desserializção.

```

### Tipo de depedências

Depedências de **Produção**
- São necessárias para a nossa aplicações rodar em produção, ou seja, ser usado pelo usuário final.

```
npm install [modulo] --production
```



Depedencias de **Desenvolvimento**
 - São necessárias apenas no desenvolvimento do projeto.

```
npm install [modulo] -D

 ou

npm install [modulo] --save-dev
```

Depedências **Globais**
- São instaladas globalmente no nosso sistema, pode ser usada em qualquer projeto.

```
npm [modulo] -g
```

### ES modules

Es (EcmaScript) Modules
- É uma forma morderna de `importar` e `exportar` módulos, o qual foi introduzida no `ES6`.
- Ela oferece uma sintaxe mais clara e mais simples.
- Para usarmos, temos de sinalizar para o `Node.js`, por meio da propriedade `type:`, no arquivo `package.json`.
- Outra forma de usar o Es Modules, e adicionar a extenção `mjs`, em seus arquivos do projeto.

Exemplo de como apontar ao node a forma de ES modules

```
{
    ""type" : "modules";
}
```
__

.01 Modo Es Modules (Es6)

```
// importando arquivo
import {Product, createProduct} from "./products.js";
```

```
// exportando arquivo
export = { 
    Product,
    createProduct
};
```



```
💡 Obs: a sintaxe antiga por padrão é chamada de CommonJs
```


.2 Modo padrão Commonjs.

```
// importando arquivo
const {Product, createProduct} = require("./products");
```

```
// exportando arquivo
module.exports = { 
    Product,
    createProduct
};
```

**Suponhamos que construimos um modulo, (blodo de código), para algum tipo de afinidade, e queremos publicá-lo, para outros devs usar em seu projeto, aqui, vou dar um exemplo de como fazer.**


### Publicando nossos modules no `NPM`.

A publicação dos modulos, é uma forma de compartilhar seus (blocos) códigos, para outros programadores usa-los em seus projetos.

vamos ver como fazer!

.1 - Crie uma conta no NPM   https://www.npmjs.com/
.2 - Após criar a conta, vamos para o terminal, dentro da pasta aonde está seus módulos. 
.3 - vamos digitar um comando, que já conhecemos bem `npm init -y`.
.4 - Com esse comando é criado um arquivo json, chamado `package.json`.

Ex:
 
```json
{
  "name": "[Nome do Modulo]",   // exemplo : @otleda/bananacrew      
  "version": "1.0.0",
  "description": "[Descricao do modulo, o que ele faz, por exemplo]",
  "main": "[arquivo principal, aonde roda seu codigo, exemplo {index.js}]", 
  "type" : "modules",   
  "scripts": {
    "start:dev" : "nodemon index.js",
  },
  "keywords": [
    [palavras chaves do seu modulo, relacionado o que faz.]
  ],
  "author": "[Criador(es) ou Mantenedor do Projeto]",
  "license": "[Licença publica ou privada] "  // exemplo MIT ou ISC
}
```

.5 - Vamos logar na sua conta do npm, via terminal:
segue o passo a passo.

```
npm login
```

.6 - Depois de logado, vamos publicar o seu modulo, no seu repositório do NPM

```
npm publish --access-public
```

instalando o pacote do npm.
```
npm install [nome do Modulo] //exemplo: @otleda/bananacrew 
```








