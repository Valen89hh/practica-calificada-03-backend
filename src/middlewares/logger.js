const morgan = require('morgan');

const format = ':method :url :status :res[content-length] - :response-time ms';

const requestLogger = morgan(format, {
  stream: {
    write: (message) => {
      const time = new Date().toISOString();
      process.stdout.write(`[${time}] ${message}`);
    },
  },
});

module.exports = requestLogger;
