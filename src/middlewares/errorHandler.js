function errorHandler(err, req, res, next) {
  const status = err.status || 500;

  if (status >= 500) {
    console.error('💥 Error interno:', err);
  }

  res.status(status).json({
    success: false,
    error: err.message || 'Error interno del servidor',
    ...(err.details ? { details: err.details } : {}),
  });
}

module.exports = errorHandler;
