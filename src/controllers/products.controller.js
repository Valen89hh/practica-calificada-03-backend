const { query } = require('../config/db');
const { fetchRandomImageUrl } = require('../services/image.service');

/**
 * GET /api/products
 * Lista todos los productos (más recientes primero).
 */
async function getAllProducts(req, res, next) {
  try {
    const { rows } = await query('SELECT * FROM products ORDER BY id DESC');
    res.json({ success: true, count: rows.length, data: rows });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/products/:id
 * Devuelve un producto por su ID.
 */
async function getProductById(req, res, next) {
  try {
    const { id } = req.params;
    const { rows } = await query('SELECT * FROM products WHERE id = $1', [id]);

    if (rows.length === 0) {
      const err = new Error(`Producto con id ${id} no encontrado`);
      err.status = 404;
      throw err;
    }

    res.json({ success: true, data: rows[0] });
  } catch (err) {
    next(err);
  }
}

/**
 * POST /api/products
 * Crea un producto. Si no se envía image_url, se obtiene de la API externa.
 */
async function createProduct(req, res, next) {
  try {
    const { name, description = null, price, stock } = req.body;
    let { image_url } = req.body;

    // Consumo de API externa: si no mandaron imagen, la buscamos automáticamente.
    if (!image_url) {
      image_url = await fetchRandomImageUrl(name);
    }

    const { rows } = await query(
      `INSERT INTO products (name, description, price, stock, image_url)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [name, description, price, stock, image_url]
    );

    res.status(201).json({ success: true, data: rows[0] });
  } catch (err) {
    next(err);
  }
}

/**
 * PUT /api/products/:id
 * Actualiza un producto existente (actualización parcial).
 */
async function updateProduct(req, res, next) {
  try {
    const { id } = req.params;

    // Verificamos que exista
    const existing = await query('SELECT * FROM products WHERE id = $1', [id]);
    if (existing.rows.length === 0) {
      const err = new Error(`Producto con id ${id} no encontrado`);
      err.status = 404;
      throw err;
    }

    // Mezclamos los datos actuales con los nuevos (solo cambia lo enviado)
    const current = existing.rows[0];
    const updated = {
      name: req.body.name ?? current.name,
      description: req.body.description ?? current.description,
      price: req.body.price ?? current.price,
      stock: req.body.stock ?? current.stock,
      image_url: req.body.image_url ?? current.image_url,
    };

    const { rows } = await query(
      `UPDATE products
       SET name = $1, description = $2, price = $3, stock = $4, image_url = $5
       WHERE id = $6
       RETURNING *`,
      [updated.name, updated.description, updated.price, updated.stock, updated.image_url, id]
    );

    res.json({ success: true, data: rows[0] });
  } catch (err) {
    next(err);
  }
}

/**
 * DELETE /api/products/:id
 * Elimina un producto.
 */
async function deleteProduct(req, res, next) {
  try {
    const { id } = req.params;
    const { rows } = await query('DELETE FROM products WHERE id = $1 RETURNING *', [id]);

    if (rows.length === 0) {
      const err = new Error(`Producto con id ${id} no encontrado`);
      err.status = 404;
      throw err;
    }

    res.json({ success: true, message: 'Producto eliminado', data: rows[0] });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
