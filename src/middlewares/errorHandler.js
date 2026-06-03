/**
 * Middleware centralizado de manejo de errores.
 * Captura cualquier error pasado con next(err) o lanzado en un controlador async.
 */
function errorHandler(err, req, res, next) {
  // Errores de validación de Joi (los marcamos con err.status = 400 en el validador)
  const status = err.status || 500;

  // Log del error en el servidor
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
