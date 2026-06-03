const axios = require('axios');

const PICSUM_LIST_URL = process.env.PICSUM_LIST_URL || 'https://picsum.photos/v2/list';

/**
 * Consume la API externa Lorem Picsum para obtener la URL de una imagen aleatoria.
 *
 * 1. Llama a GET https://picsum.photos/v2/list  -> devuelve un array de imágenes (JSON).
 * 2. Elige una al azar y devuelve su download_url redimensionada.
 *
 * Si la API externa falla, devuelve una URL de respaldo construida con el "seed"
 * (también de picsum.photos), de modo que nunca quede un producto sin imagen.
 */
async function fetchRandomImageUrl(seed = 'producto') {
  try {
    const page = Math.floor(Math.random() * 10) + 1; // páginas 1..10
    const { data } = await axios.get(PICSUM_LIST_URL, {
      params: { page, limit: 30 },
      timeout: 8000,
    });

    if (Array.isArray(data) && data.length > 0) {
      const random = data[Math.floor(Math.random() * data.length)];
      // download_url apunta a la imagen original; pedimos un tamaño manejable.
      return `https://picsum.photos/id/${random.id}/400/300`;
    }
    throw new Error('Respuesta vacía de Lorem Picsum');
  } catch (err) {
    console.warn('⚠️  Falló la API externa de imágenes, usando respaldo:', err.message);
    // URL de respaldo: picsum genera una imagen determinística a partir del seed.
    const safeSeed = encodeURIComponent(seed).slice(0, 40) || 'producto';
    return `https://picsum.photos/seed/${safeSeed}/400/300`;
  }
}

module.exports = { fetchRandomImageUrl };
