const Joi = require('joi');

// Esquema para crear un producto (POST).
// image_url es opcional: si no se envía, se obtiene de la API externa.
const createProductSchema = Joi.object({
  name: Joi.string().min(2).max(150).required().messages({
    'string.empty': 'El nombre es obligatorio',
    'string.min': 'El nombre debe tener al menos 2 caracteres',
    'any.required': 'El nombre es obligatorio',
  }),
  description: Joi.string().allow('', null).max(2000),
  price: Joi.number().precision(2).min(0).required().messages({
    'number.base': 'El precio debe ser un número',
    'any.required': 'El precio es obligatorio',
  }),
  stock: Joi.number().integer().min(0).required().messages({
    'number.base': 'El stock debe ser un número entero',
    'any.required': 'El stock es obligatorio',
  }),
  image_url: Joi.string().uri().allow('', null),
});

// Esquema para actualizar (PUT). Todos los campos son opcionales,
// pero debe enviarse al menos uno.
const updateProductSchema = Joi.object({
  name: Joi.string().min(2).max(150),
  description: Joi.string().allow('', null).max(2000),
  price: Joi.number().precision(2).min(0),
  stock: Joi.number().integer().min(0),
  image_url: Joi.string().uri().allow('', null),
})
  .min(1)
  .messages({
    'object.min': 'Debes enviar al menos un campo para actualizar',
  });

/**
 * Devuelve un middleware que valida req.body contra el esquema dado.
 * Si falla, crea un error 400 con los detalles y lo pasa a next().
 */
function validate(schema) {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
    });

    if (error) {
      const err = new Error('Datos inválidos');
      err.status = 400;
      err.details = error.details.map((d) => d.message);
      return next(err);
    }

    req.body = value; // datos ya saneados
    next();
  };
}

module.exports = {
  validateCreate: validate(createProductSchema),
  validateUpdate: validate(updateProductSchema),
};
