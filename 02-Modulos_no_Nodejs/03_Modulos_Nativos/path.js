const path = require("path");
const fs = require("fs");

const content = fs.readFileSync(path.join(__dirname, "text.md"), "utf-8");

// Variáveis global do fileSystem
const f = __filename;
const d = __dirname;

console.log(`
   -1. Caminho do arquivo:" ${f}
     
   -2. Caminho da pasta:, ${d}
    `);

// Pegar nome do arquivo
const fileName = path.basename(__filename);

// Pegar o nome da pasta
const dirName = path.basename(__dirname);

// Pegar a extensão do arquivo
const extName = path.extname(__filename);

console.log(`
    -3.  
    Nome do Arquivo: ${fileName} 
    Nome do Diretorio: ${dirName}
    Nome da Extensão: ${extName}
    `);

// Juntar caminho criando pasta + arquivo
const juntar = path.join(__dirname, "Folder", "arquivo.php");

console.log(" -4. Criando Pasta e Arquivo:", juntar);

// Criar arquivo no diretorio atual e escrever algum conteudo.
const textMd = content;

const Criar = fs.writeFile(
  path.join(__dirname, "arquivo.md"),
  `${textMd}`,
  (err) => {
    if (err) {
      console.log("(ALERTA !!!) Nao foi possivel criar o arquivo...", err);
    }
  },
);
console.log(" -5. Arquivo criado com sucesso!");
