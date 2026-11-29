require('dotenv').config();
const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;
const SALUDO = process.env.SALUDO || 'Hola mundo';

app.get('/', (req, res) => {
  res.send(`<h1>${SALUDO}</h1><p>Hecho por Angel Jesus Lopez Damian</p>`);
});

app.listen(PORT, () => {
  console.log('Servidor activo en puerto ' + PORT);
});