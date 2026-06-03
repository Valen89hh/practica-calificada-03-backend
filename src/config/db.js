const { Pool } = require('pg');

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  console.warn('⚠️  DATABASE_URL no está definida. Revisa tu archivo .env');
}

// Render (y la mayoría de Postgres en la nube) requieren SSL.
// En local (localhost / 127.0.0.1) desactivamos SSL.
const isLocal = /localhost|127\.0\.0\.1/.test(connectionString || '');

const pool = new Pool({
  connectionString,
  ssl: isLocal ? false : { rejectUnauthorized: false },
});

pool.on('error', (err) => {
  console.error('Error inesperado en el pool de PostgreSQL:', err.message);
});

// Helper para ejecutar consultas en cualquier parte de la app.
const query = (text, params) => pool.query(text, params);

module.exports = { pool, query };
