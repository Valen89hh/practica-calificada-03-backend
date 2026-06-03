const { Router } = require('express');
const controller = require('../controllers/products.controller');
const { validateCreate, validateUpdate } = require('../validators/product.validator');

const router = Router();

// GET    /api/products       -> listar todos
router.get('/', controller.getAllProducts);

// GET    /api/products/:id   -> obtener por id
router.get('/:id', controller.getProductById);

// POST   /api/products       -> crear (con imagen automática) + validación
router.post('/', validateCreate, controller.createProduct);

// PUT    /api/products/:id   -> actualizar + validación
router.put('/:id', validateUpdate, controller.updateProduct);

// DELETE /api/products/:id   -> eliminar
router.delete('/:id', controller.deleteProduct);

module.exports = router;
