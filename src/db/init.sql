-- Tabla de productos del ecommerce
CREATE TABLE IF NOT EXISTS products (
  id          SERIAL PRIMARY KEY,
  name        VARCHAR(150) NOT NULL,
  description TEXT,
  price       DECIMAL(10, 2) NOT NULL DEFAULT 0,
  stock       INT NOT NULL DEFAULT 0,
  image_url   VARCHAR(500),
  created_at  TIMESTAMP NOT NULL DEFAULT NOW()
);
