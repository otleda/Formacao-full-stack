# Introducao ao Docker

### O que é Docker ?

- Docker é uma ferramenta que permite desenvolver, enviar e executar aplicações em containers, que são ambientes isolados.

- É um software de virtualização.
- Torna o desenvolvimento de software mais fácil.
- Armazena toda a sua aplicação e suas depedencias em um único pacote.

### Qual o problema ele resolve ?

- Ele venho resolver o problema que tinha com a aplicação, quando precisarmos rodar e sistema operacionais diferente, ou rodar com uma versão específica
- Com o isso, não precisamos baixar nenhum tipo de programa, para rodar a sua aplicação, apenas o Docker.
- Tudo isso fica dentro de uma image.

### Imagens no Docker

- Imagens são como arquivos "esqueleto", que contêm tudo o que é necessário para rodar uma aplicação.
- A imagem contém todo o código da aplicação, suas depedências e o sistema operacional.
- Uma imagem pode ser publicada e usada, no **Docker Registry**, para que qualquer pessoa consiga usá-la.

IMAGENS DOCKER

- Código da aplicação (js)
- Suas depedências (Node, NPM)
- Sistema Operacional (Linux)

`docker run <imagem>`

DOCKER CONTAINER

- docker imagem

### Comandos basicos do Docker

#### Comandos de Contêineres

.1 `docker run <image>` : É usado para criar e iniciar um container
.2 `docker ps` : lista os contêineres em execução.
.3 `docker ps -a` : Lista todos os contêineres (incluíndo os parados).
.4 `docker stop <container>` : Para um container em execução.
.5 `docker start <container>` : Inicia um contâiner parado.
.6 `docker rm <container>` : Remove um ou mais containers.
.7 `docker exec -it <container> /bin/bash ` : Entra no terminal do container e execução.
flag -> -i keep STDIN open (Interactive Mode)
flag -> -t allocates a pseudo-TTY
.8 `docker logs <container>`: Exibe os logs do Container.
.9 `docker run -d <imagem>` : Ele inicia o container e deixa o terminal livre, gerando uma chave ID (686925961f38ba3d45e7be048b0531d33638c11a801f030ecd2fa1dfec112b22)
.10 `docker run -d -p <minha porta: porta da onde esta rodando a img <imagem>` : flags:: -d => detached -p => porta

```js
   docker run -d -p 9000:80 nginx
```

.11 `docker run -d --name <add nome do container> -p <porta user>:<porta container> <imagem>` : a flag --name, dar o name ao container, tornando sua referência mais simples, em vez de usar o ID gerado automaticamente.

```js
   docker run -d --name web-app -p 9000:80 nginx
```

#### Comandos de Imagens

.1 `docker images` : Lista imagens disponiveis localmente.
.2 `docker pull <imagem>` : Baixa uma imagem do Docker Hub.
.3 `docker build -t <name>` : Constroi uma imagem a partir de um Dockerfile.
.4 `docker rmi <imagem>` : Remove uma ou mais imagens.

#### Comandos de Volume de Redes

.1 `docker volume ls` : Lista os volumes
.2 `docker volume rm <volume>` : Remove um volume.
.3 `docker network ls` : Lista as redes Docker.

#### Gerenciamento e Limpeza

.1 `docker system prune` : Remove containes, redes e imagens (dangling) não utilizados.
.2 `docker stats` : Exibe informações de uso de CPU e Memória em tempo real.
.3 `docker inspect <container/imagem>` : Mostra infomrções detalhadas de um objeto Docker.

#### Comandos Dockers

`docker attach` – Acessar dentro do container e trabalhar a partir dele.
`docker build` – A partir de instruções de um arquivo Dockerfile eu possa criar uma imagem.
`docker commit` – Cria uma imagem a partir de um container.
`docker cp` – Copia arquivos ou diretórios do container para o host.
`docker create` – Cria um novo container.
`docker diff` – Exibe as alterações feitas no filesystem do container.
`docker events` – Exibe os eventos do container em tempo real.
`docker exec` – Executa uma instrução dentro do container que está rodando sem precisar atachar nele.
`docker export` – Exporta um container para um arquivo .tar.
`docker history` – Exibe o histórico de comandos que foram executados dentro do container.
`docker images` – Lista as imagens disponíveis no host.
`docker import` – Importa uma imagem .tar para o host.
`docker info` – Exibe as informações sobre o host.
`docker inspect` – Exibe r o json com todas as configurações do container.
`docker kill` – Da Poweroff no container.
`docker load` – Carrega a imagem de um arquivo .tar.
`docker login` – Registra ou faz o login em um servidor de registry.
`docker logout` – Faz o logout de um servidor de registry.
`docker logs` – Exibe os logs de um container.
`docker port` – Abre uma porta do host e do container.
`docker network` – Gerenciamento das redes do Docker.
`docker node` – Gerenciamento dos nodes do Docker Swarm.
`docker pause` – Pausa o container.
`docker port` – Lista as portas mapeadas de um container.
`docker ps` – Lista todos os containers.
`docker pull` – Faz o pull de uma imagem a partir de um servidor de registry.
`docker push` – Faz o push de uma imagem a partir de um servidor de registry.
`docker rename` – Renomeia um container existente.
`docker restart` – Restarta um container que está rodando ou parado.
`docker rm` – Remove um ou mais containeres.
`docker rmi` – Remove uma ou mais imagens.
`docker run` – Executa um comando em um novo container.
`docker save` – Salva a imagem em um arquivo .tar.
`docker search` – Procura por uma imagem no Docker Hub.
`docker service` – Gernciamento dos serviços do Docker.
`docker start` – Inicia um container que esteja parado.
`docker stats` – Exibe informações de uso de CPU, memória e rede.
`docker stop` – Para um container que esteja rodando.
`docker swarm` – Clusterização das aplicações em uma orquestração de várias containers, aplicações junto.
`docker tag` – Coloca tag em uma imagem para o repositorio.
`docker top` – Exibe os processos rodando em um container.
`docker unpause` – Inicia um container que está em pause.
`docker update` – Atualiza a configuração de um ou mais containers.
`docker version` – Exibe as versões de API, Client e Server do host.
`docker volume` – Gerenciamento dos volumes no Docker.
`docker wait` – Aguarda o retorno da execução de um container para iniciar esse container.

---

mapear um diretório do sistema local para um diretório dentro do container?

OBS: Temos um conceito no Docker, de que toda a imagem ( aonde está todo o seu código, e suas depedências od seu projeto),
vai para um container para ser executado. Esse container está em uma rede do Docker, que acessamos através da porta, o qual é fornecido.
Com isso foi criado o volume, que tem o conceito de apontamento de arquivos, ou caminho.

**Volume** : é como um mapeamento que fazemos, apontado algum arquivo ou diretrio a ser acessado em outro lugar.

Exemplo.

- apontado um diretório de seu localhost ( exemplo ), para o diretório do container dentro do Dokcer.

```zsh
    docker run -d --name web-app -p 3000:80 -v ~/myNginx:/usr/share/nginx/html nginx

 # dockker run -detached --name <name da img> -porta <my port>:<port docker> -volume <caminho do diretorio localhost>:<caminho diretorio docker> <image docker hub>
```

### Vamos Criar uma imagem, subir para o Docker .

Para se criar uma imagem, precisamos primeiro criar um arquivo `dockerfile`, nesse arquivo iremos apontar o diretorio e arquivos necessários para rodar a sua aplicação.

Vamos pensar que esse arquivo seja um manual de instruções, para que de fato conseguirnos montar uma imagem, que pode ser executada no container.

.1 Comandos que iremos aborda dentro do arquivo são:

FROM : É a instrução obrigatória em um Dockerfile, que defina a base para o buid
COPY : Copia o diretório e arquivo, do seu projeto para dentro da imagem, arquivos necessários para rodar a sua aplicação
WORKDIR : Entra dentro da pasta

RUN : executa um comando
CMD : define o comando padrão a ser executado quando um contêiner é iniciado a partir de uma imagem.

Exemplo caso de uso do arquivo dockerfile.

```sh
FROM node:19-alpine
COPY package.json /app/
COPY src /app/
WORKDIR /app
RUN npm install
EXPOSE 3000
CMD ["node","server.js"]

```

acima são as isntrução dada ao Docker, para que de fato podermos criarmos uma imagem.

.2 Agora vamos construir a imagem com o comando abaixo.

```sh
// docker build -t <nome da tag> <caminho do diretorio aonde esta o arquivo dockerfile>

docker build -t node-app .
```

.1 Criar uma imagem da sua aplicacao.

- vamos criar um arquivo **Dockerfile**, nesse arquivo vai conter o schema necessário para rodar a sua aplicação, dentro do arquivo ter comandos, passando passo-a-passo, para que de fato crie uma imagem dentro do seu Docker.
  _Comandos_
  FROM : É a instrução obrigatória em um Dockerfile, que defina a base para o buid, ou seja a partir de qual imagem sua aplicação irar rodar.
  COPY : Copia o diretório e arquivo, do seu localhost do seu projeto para dentro da imagem, arquivos necessários para rodar a sua aplicação
  WORKDIR : Entra dentro da pasta
  RUN : executa um comando
  CMD : define o comando padrão a ser executado quando um contêiner é iniciado a partir de uma imagem.

```bash
   # Exemplo do arquivo Dockerfile
   FROM node:19-alpine
   COPY package.json /app/
   COPY src /app/
   WORKDIR /app
   RUN npm install
   EXPOSE 3000
   CMD ["node","server.js"]
```

.2 Depois de ter criado o arquivo **Dockerfile**, vamos fazer o _Build_ do mesmo, dessa forma criaremos a _imagem_ da sua aplicação.

- vc tem que está dentro da pasta aonde contem o arqivo Dockerfile [.], o ponto no final do comando indica "nesta pasta".

```bash
   # docker build -tag <name-img> <dir>
   docker build -t node-server
```

.3 Depois de ter feito o Build ( subido os arquivos para o Docker ), vamos no terminal e digitar esse comando abaixo:

```zsh
 docker images

 ## saída do comando

 # REPOSITORY    TAG       IMAGE ID       CREATED       SIZE
 # node-server   latest    73687618d620   5 hours ago   261MB
 # nginx         latest    341bf0f3ce6c   13 days ago   237MB
```

Com esse comando, conseguirmos ver no host, que nossa imagem criada foi concluído com sucesso, e já está disponivel no Docker.

.4 Bom , agora com a sua imagem já criada, e upada no Docker, temos de roda-la no **Container**, para isso temos de rodar esse comadando abaixo

```zsh
   docker run -d --name app-test -p 3000:80 -v ~/app:/usr/app  node-server
   # Exemplo.

   # docker
   # run : node-server <nome da image>
   # --name <nome da sua img>
   # -d : detached
   # -p : port <porta localhost>:<porta do server docker>
   # -v : volume <caminho diretorio lolahost>:<caminho diretorio docker>
```

Com isso conseguirmos rodar um container com a imagem da nossa aplicação, com algumas flags adicionado no comando, conseguimos alguns recurso.
