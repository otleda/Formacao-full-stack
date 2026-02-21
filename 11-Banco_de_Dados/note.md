### Rodando Postgres no Docker

```sh
# Criar diretório para o volume (se não existir)
mkdir -p ~/postgres/finance-app

# Executar container PostgreSQL
docker run -d \
  --name postgres-container \
  -e POSTGRES_PASSWORD=020914 \
  -e POSTGRES_USER=root \
  -e POSTGRES_DB=finance-app \
  -e POSTGRES_INITDB_ARGS="--encoding=UTF8 --locale=pt_BR.UTF-8" \
  -e TZ=America/Sao_Paulo \
  -e PGDATA=/var/lib/postgresql/data/pgdata \
  -v ~/postgres/finance-app:/var/lib/postgresql/data \
  -p 5432:5432 \
  --restart unless-stopped \
  postgres:16-alpine
```

1. Criação automática do diretório do volume:
   Adicionado mkdir -p ~/postgres/finance-app antes do comando docker run para criar o diretório se não existir
2. Versão específica do PostgreSQL:
   Alterado para postgres:16-alpine (versão estável e leve)
3. Variáveis de ambiente adicionais:
   POSTGRES_INITDB_ARGS: define encoding UTF8 e locale pt_BR
   TZ: timezone America/Sao_Paulo
   PGDATA: define o caminho dos dados dentro do container
   --restart unless-stopped: reinicia automaticamente o container em caso de falha
