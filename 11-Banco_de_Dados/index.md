# O que é um Banco de Dados (DB) ?

- É exxencialmente uma coleção de informações
- Oferece a possibildiades de realizar operações específicas nessas informações.
  - Leitura, criação, atualização e delete. (CRUD)

## Tipos de Bancos de dados

### Banco de dados relacionais ( SQL )

- Os dados são organizados em tabelas, com linhas e colunas, cada coluna tem um tipo (string, Int, Char, Float ...etc)
- A Tabela representa uma entidade, as Linhas um objeto dessa entidade, as Colunas suas propriedades.

#### Principal Características

- Fornecem uma estrutura organizada, confiável e rígida, para armazenar e recuperar dados.
- É o tipo mais popular no mercado, devido a sua maturidade, padrões estabelecidas e confiabilidade.
- Seguem o princípio ACID (Atomicidade, Consistência, Isolamento e Durabilidade).
- Usamos uma linguagem de consulta SQL (Structured Query Language) para gerencia-los.

#### Aplicabilidade

- E-commerces, sistema de reserva e agendamentos, relatórios, blogs, gestão empresárial etc..

### Banco de Dados Não Relacionais ( NoSQL )

- O dados podem ser organizados em documentos, similares ao JSON.
- São mais flexíveis do que os bancos relacionais.

#### Principal Caracteristicas

- São extremamente flexíveis, não precisamos alterar registros já exixtentes, ao adicionar novos campos.
- POdemos aumentar a sua capacidade, adicionando mais servidores ( escalabilidade horizontal )
- São projetados para um enorme volume de dados complexos, leitura constuma ser mais rápida.

#### Aplicabiliade

- Big Data, Algoritimo de recomendação, Armazenamento e análise de logs, dipositivos IoT.

## SQL : Tipos de Dados (Data Types)

_Textos/Strings_

- CHAR - texto com tamanho fixo de 1 caractere
- CHAR(n) - texto com tamanho fixo de n caracteres, se o valor for menor que n, espaços seram add.
- VARCHAR - texto com tamanho maximo de 255 caracteres
- VARCHAR(n) - texto com tamanho n maximo, se o valor for menor que n, espacos não será add.
- TEXT - texto com tamanho limitado de caracteres.

_Numeros Seriais_ numeros que se autoincrementam

- SMALLSERIAL - vai de 1 até 32.768
- SERIAL - vai de 1 até 2147483647
- BIGSERIAL - vai de 1 até 9.223.372.036.854.775.807.

_Numeros Inteiros_ números sem decimais:

- SMALLINT - -32,768 to +32,767
- INTEGER - -2,147,483,648 to +2,147,483,647
- BIGINT - -9,223,372,036,854,775,808 to +9,223,372,036,854,775,807

_NUmeros Flutuantes_ Números com decimais:

- DECIMAL & NUMERIC - 131.032 digitos inteiros, 16.383 dígitos decimais

```js
  CREATE TABLE tabela_decimal(
    valor_decimal DECIMAL(10,2)
  );
  CREATE TABLE tabela_numero(
    valor_numero NUMERIC(10,2)
  );
```

_Datas & Timestamps_

- Date - Data no formato (2026-11-25) Ano-Mes-Dia
- TIME - Horários, sem fuso horário (23:45:34)
- TIMESTAMP - Representa datas e horários com fuso horario ( 2025-11-23 22:10:45 )
- melhor prática é sempre deixar o fuso horário como UTC

1. Manipulação de Tabelas: O Felipe começou a aula demonstrando como adicionar usuários à tabela "users" e também como alterar os dados com o comando _UPDATE_.
2. Operadores em SQL: Foram introduzidos operadores de comparação, como >, <, >= e <=, utilizados para selecionar usuários com base na idade.Condicionais _AND_ e _OR_ foram explicados, mostrando como combinar múltiplas condições em uma consulta.
3. Foram introduzidos operadores de comparação, como >, <, >= e <=, utilizados para selecionar usuários com base na idade.
4. Condicionais _AND_ e _OR_ foram explicados, mostrando como combinar múltiplas condições em uma consulta.
5. Pesquisas de Texto: O uso do operador _LIKE_ foi abordado para pesquisar strings dentro de campos, e também introduzido o _NOT LIKE_.
6. Ordenação de Resultados: O comando _ORDER BY_ permite organizar os resultados de uma consulta em ordem crescente ou decrescente, com exemplos práticos.
7. Paginação: O uso de _LIMIT_ e _OFFSET_ foi discutido como uma abordagem para paginar resultados em consultas SQL, permitindo selecionar subconjuntos de registros.
8. Agrupamento e Funções Agregadas: O _GROUP BY_ foi explicado, juntamente com algumas funções agregadas como _COUNT_, _SUM_, _AVG_, _MAX_, e _MIN_. O Felipe usou essas funções para demonstrar como contar e sumarizar dados em uma tabela.
9. Comparação com Bancos Não Relacionais: O Felipe destacou as vantagens dos bancos de dados relacionais e a flexibilidade que o SQL oferece em comparação com bancos não relacionais, como o MongoDB.
