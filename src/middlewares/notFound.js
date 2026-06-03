/**
 * Middleware para rutas no encontradas (404).
 */
function notFound(req, res, next) {
  res.status(404).json({
    success: false,
    error: 'Ruta no encontrada',
    path: req.originalUrl,
  });
}

module.exports = notFound;
