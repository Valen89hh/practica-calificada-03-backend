const fs = require('fs');
const path = require('path');
const { pool } = require('../config/db');

/**
 * Ejecuta el script init.sql para crear la tabla `products` si no existe.
 * Se llama automáticamente al arrancar el servidor (server.js).
 */
async function initDb() {
  const sqlPath = path.join(__dirname, 'init.sql');
  const sql = fs.readFileSync(sqlPath, 'utf8');
  await pool.query(sql);
  console.log('✅ Base de datos lista (tabla "products" verificada).');
}

// Permite ejecutarlo manualmente: `npm run db:init`
if (require.main === module) {
  require('dotenv').config();
  initDb()
    .then(() => pool.end())
    .then(() => process.exit(0))
    .catch((err) => {
      console.error('Error al inicializar la BD:', err.message);
      process.exit(1);
    });
}

module.exports = { initDb };
