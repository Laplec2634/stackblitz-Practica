// 1. Cargar la libreria

const express = require('express');
const app = express();
const port = 3000;

// 2. Configuración documento JSON

app.use(express.json());

// 3. Base de datos

const items = [
  {
    id: 1,
    nombre: 'Laptop Lenovo IdeaPad 3',
    categoria: 'Electrónica',
    precio: 750,
    disponible: true,
    stock: 12,
  },
  {
    id: 2,
    nombre: 'Mouse Logitech M170',
    categoria: 'Accesorios',
    precio: 15,
    disponible: true,
    stock: 50,
  },
  {
    id: 3,
    nombre: 'Teclado Mecánico Redragon K552',
    categoria: 'Accesorios',
    precio: 45,
    disponible: false,
    stock: 0,
  },
  {
    id: 4,
    nombre: 'Monitor Samsung 24" LED',
    categoria: 'Electrónica',
    precio: 180,
    disponible: true,
    stock: 20,
  },
  {
    id: 5,
    nombre: 'Disco Duro Externo 1TB',
    categoria: 'Almacenamiento',
    precio: 65,
    disponible: true,
    stock: 35,
  },
];

// 4. Rutas raiz

app.get('/', (req, res) => {
  res.send(`
    <html>
      <head>
        <title>Mi API - Productos</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            background-color: #f4f4f4;
            text-align: center;
            padding: 50px;
          }
          h1 {
            color: #2c3e50;
          }
          p {
            font-size: 18px;
          }
          .box {
            background: white;
            padding: 20px;
            border-radius: 10px;
            box-shadow: 0 0 10px rgba(0,0,0,0.1);
            display: inline-block;
          }
        </style>
      </head>
      <body>
        <div class="box">
          <h1>Bienvenido a la API de Productos</h1>
          <p>Esta API permite consultar una base de datos simulada de productos electrónicos.</p>
          <p>Endpoints disponibles:</p>
          <ul style="list-style:none;">
            <li><b>/api/v1/items</b> - Lista todos los productos</li>
            <li><b>/api/v1/status</b> - Estado de la API</li>
          </ul>
        </div>
      </body>
    </html>
  `);
});

// 5. Rutas listadas

app.get('/', (req, res) => {
  res.redirect('/api/v1/items');
});

app.get('/api/v1/items', (req, res) => {
  res.json(items);
});

// 6. Rutas de estados

app.get('/api/v1/status', (req, res) => {
  res.json({
    version: 'v1.0.0',
    fecha: new Date().toISOString(),
  });
});

// 7. Encender el servidor

app.listen(port, () => {
  console.log(`Running on port ${port}`);
});
