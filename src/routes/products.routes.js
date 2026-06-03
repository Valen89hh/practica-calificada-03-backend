const { Router } = require('express');
const controller = require('../controllers/products.controller');
const { validateCreate, validateUpdate } = require('../validators/product.validator');

const router = Router();

router.get('/', controller.getAllProducts);
router.get('/:id', controller.getProductById);
router.post('/', validateCreate, controller.createProduct);
router.put('/:id', validateUpdate, controller.updateProduct);
router.delete('/:id', controller.deleteProduct);

module.exports = router;
