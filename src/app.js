const express = require('express');
const cors = require('cors');

const requestLogger = require('./middlewares/logger');
const notFound = require('./middlewares/notFound');
const errorHandler = require('./middlewares/errorHandler');
const productsRouter = require('./routes/products.routes');

const app = express();

// ----- Middlewares globales -----
const corsOrigin = process.env.CORS_ORIGIN || '*';
app.use(
  cors({
    origin: corsOrigin === '*' ? true : corsOrigin.split(',').map((o) => o.trim()),
  })
);
app.use(express.json());
app.use(requestLogger); // middleware de logging (morgan + formato propio)

// ----- Healthcheck / raíz -----
app.get('/', (req, res) => {
  res.json({
    name: 'Ecommerce API',
    status: 'ok',
    docs: '/api/products',
  });
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', uptime: process.uptime() });
});

// ----- Rutas de la API -----
app.use('/api/products', productsRouter);

// ----- Manejo de rutas no encontradas y errores -----
app.use(notFound);
app.use(errorHandler);

module.exports = app;
