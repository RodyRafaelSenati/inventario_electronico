const express = require('express');
const path = require('path');
require('./src/db/init');

const productRoutes = require('./src/routes/productRoutes');

const app = express();

app.use(express.static(path.join(__dirname, 'public')));

app.use(express.json());

// usar rutas
app.use('/api', productRoutes);

app.get('/', (req, res) => {
    res.send('API de Inventario funcionando');
});

app.listen(3000, () => {
    console.log('Servidor corriendo en http://localhost:3000');
});