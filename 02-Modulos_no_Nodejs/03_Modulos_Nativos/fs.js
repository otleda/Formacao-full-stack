const fs = require("fs");
const path = require("path");

// Criando pasta em um diretório.
fs.mkdir(path.join(__dirname, "folderImg"), (err) => {
  if (err) {
    console.log("Error ao criar o Diretorio ...", err);
  }
});
console.log("Pasta criada com Sucesso !!!");

// Criando um arquivo e add conteudo na pasta atual.
fs.writeFile(path.join(__dirname, "arquivo.md"), `${textMd}`, (err) => {
  if (err) {
    console.log("(ALERTA !!!) Nao foi possivel criar o arquivo...", err);
  }
});
console.log(" -5. Arquivo criado com sucesso!");
