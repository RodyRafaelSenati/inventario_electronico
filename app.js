const express = require('express');
require('./src/db/init');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.send('API de Inventario funcionando');
});

app.listen(3000, () => {
    console.log('Servidor corriendo en http://localhost:3000');
});