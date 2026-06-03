require('dotenv').config();

const app = require('./src/app');
const { initDb } = require('./src/db/initDb');

const PORT = process.env.PORT || 4000;

// Inicializa la base de datos (crea la tabla si no existe) y luego levanta el servidor.
initDb()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`🚀 Servidor escuchando en http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ No se pudo inicializar la base de datos:', err.message);
    process.exit(1);
  });
