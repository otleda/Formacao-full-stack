const fs = require("fs");
fs.writeFile("arquivo.md", "### Hellow Adelto!!!", (err)=>{
    console.log("Arquivo criado com sucesso...", err);
});