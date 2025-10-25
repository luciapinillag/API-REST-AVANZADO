CREATE DATABASE farmacia;
\c farmacia;
CREATE TABLE medicamentos (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    precio INT NOT NULL,
    stock INT NOT NULL,
);
INSERT INTO medicamentos (nombre, precio, stock) VALUES
('Paracetamol', 500, 100),
('Ibuprofeno', 800, 150),
('Amoxicilina', 1200, 80),
('Loratadina', 600, 200);   