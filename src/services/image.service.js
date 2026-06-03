const axios = require('axios');

const PICSUM_LIST_URL = process.env.PICSUM_LIST_URL || 'https://picsum.photos/v2/list';

async function fetchRandomImageUrl(seed = 'producto') {
  try {
    const page = Math.floor(Math.random() * 10) + 1;
    const { data } = await axios.get(PICSUM_LIST_URL, {
      params: { page, limit: 30 },
      timeout: 8000,
    });

    if (Array.isArray(data) && data.length > 0) {
      const random = data[Math.floor(Math.random() * data.length)];
      return `https://picsum.photos/id/${random.id}/400/300`;
    }
    throw new Error('Respuesta vacía de Lorem Picsum');
  } catch (err) {
    console.warn('⚠️  Falló la API externa de imágenes, usando respaldo:', err.message);
    const safeSeed = encodeURIComponent(seed).slice(0, 40) || 'producto';
    return `https://picsum.photos/seed/${safeSeed}/400/300`;
  }
}

module.exports = { fetchRandomImageUrl };
