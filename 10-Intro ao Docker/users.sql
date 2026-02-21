CREATE TABLE users (
    id UUID PRIMARY KEY,
    firstName VARCHAR(50) NOT NULL,
    lastName VARCHAR(50) NOT NULL,
    email VARCHAR(100) NOT NULL,
    password VARCHAR(100) NOT NULL
);

INSERT INTO users VALUES(
    '550e8400-e29b-41d4-a716-446655440000',  -- UUID válido (pode usar gen_random_uuid() no PostgreSQL)
    'John', 
    'Furlane', 
    'john@email.com',  -- Corrigido: 'jonh' -> 'john'
    'password'
);

SELECT * FROM users;
