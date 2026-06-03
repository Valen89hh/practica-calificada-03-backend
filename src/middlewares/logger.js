const morgan = require('morgan');

/**
 * Middleware de logging.
 * Usa morgan con un formato personalizado que incluye método, URL,
 * código de estado y tiempo de respuesta.
 */
const format = ':method :url :status :res[content-length] - :response-time ms';

const requestLogger = morgan(format, {
  // Pinta un prefijo con hora para identificar cada petición en los logs.
  stream: {
    write: (message) => {
      const time = new Date().toISOString();
      process.stdout.write(`[${time}] ${message}`);
    },
  },
});

module.exports = requestLogger;
