# 🛍️ Ecommerce API — Backend (Express.js + PostgreSQL)

API RESTful para la gestión de productos de un ecommerce. Desarrollada con **Express.js** y **PostgreSQL**. Al crear un producto, la imagen se obtiene **automáticamente desde una API externa** (Lorem Picsum).

> Parte de la **Práctica Calificada N°03** — Diseño de Aplicaciones Web Avanzado (TECSUP).
> Frontend (Next.js): repositorio aparte.

---

## 🧰 Tecnologías

- Node.js + Express.js
- PostgreSQL (`pg`)
- Joi (validación)
- Morgan (logging)
- Axios (consumo de API externa)
- [Lorem Picsum](https://picsum.photos) (imágenes)

---

## 📂 Estructura

```
backend/
├── server.js              # Punto de entrada (inicializa BD y levanta el server)
├── requests.http          # Pruebas rápidas de la API (REST Client)
└── src/
    ├── app.js             # Configuración de Express y middlewares
    ├── config/db.js       # Pool de conexión a PostgreSQL
    ├── controllers/       # Lógica de cada endpoint
    ├── routes/            # Rutas /api/products
    ├── services/          # Consumo de la API externa (imágenes)
    ├── validators/        # Validación con Joi
    ├── middlewares/       # Logging, manejo de errores, 404
    └── db/                # init.sql + inicialización automática
```

---

## 🚀 Instalación local

Requisitos: Node.js 18+ y PostgreSQL (local o en la nube).

```bash
git clone https://github.com/Valen89hh/practica-calificada-03-backend.git
cd practica-calificada-03-backend
npm install

# Variables de entorno
cp .env.example .env        # Windows: copy .env.example .env
# Edita DATABASE_URL en .env
```

`.env`:
```env
PORT=4000
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/ecommerce
PICSUM_LIST_URL=https://picsum.photos/v2/list
CORS_ORIGIN=*
```

Crea la base de datos (una vez):
```sql
CREATE DATABASE ecommerce;
```

Arranca (la tabla `products` se crea sola al iniciar):
```bash
npm run dev    # con nodemon
# o
npm start
```
Servidor en **http://localhost:4000**

---

## 🗄️ Tabla `products`

| Campo        | Tipo           |
|--------------|----------------|
| `id`         | SERIAL (PK)    |
| `name`       | VARCHAR(150)   |
| `description`| TEXT           |
| `price`      | DECIMAL(10,2)  |
| `stock`      | INT            |
| `image_url`  | VARCHAR(500)   |
| `created_at` | TIMESTAMP      |

---

## 📡 Endpoints

Base: `/api/products`

| Método | Ruta                | Descripción                        |
|--------|---------------------|------------------------------------|
| GET    | `/api/products`     | Listar todos                       |
| GET    | `/api/products/:id` | Obtener por ID                     |
| POST   | `/api/products`     | Crear (imagen automática)          |
| PUT    | `/api/products/:id` | Actualizar                         |
| DELETE | `/api/products/:id` | Eliminar                           |

### Ejemplos

**Crear** (imagen asignada automáticamente):
```bash
curl -X POST http://localhost:4000/api/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Camiseta básica","description":"Algodón 100%","price":49.90,"stock":100}'
```
```json
{
  "success": true,
  "data": {
    "id": 1, "name": "Camiseta básica", "price": "49.90", "stock": 100,
    "image_url": "https://picsum.photos/id/237/400/300"
  }
}
```

**Listar:** `curl http://localhost:4000/api/products`
**Obtener:** `curl http://localhost:4000/api/products/1`
**Actualizar:** `curl -X PUT .../api/products/1 -H "Content-Type: application/json" -d '{"price":39.90}'`
**Eliminar:** `curl -X DELETE http://localhost:4000/api/products/1`

**Error de validación (400):**
```json
{ "success": false, "error": "Datos inválidos", "details": ["El nombre es obligatorio"] }
```

---

## ☁️ Despliegue en Render

1. **New → PostgreSQL** → copia la *Internal Database URL*.
2. **New → Web Service** → conecta este repo.
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Env vars:
     - `DATABASE_URL` = URL de Postgres de Render
     - `PICSUM_LIST_URL` = `https://picsum.photos/v2/list`
     - `CORS_ORIGIN` = `https://practica-calificada-03-frontend.vercel.app`
3. La tabla `products` se crea automáticamente al primer arranque.

URL del backend en línea: `https://practica-calificada-03-backend.onrender.com`
