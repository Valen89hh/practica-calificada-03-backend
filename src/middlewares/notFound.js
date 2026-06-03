function notFound(req, res, next) {
  res.status(404).json({
    success: false,
    error: 'Ruta no encontrada',
    path: req.originalUrl,
  });
}

module.exports = notFound;
