const express = require('express');
require('./src/db/init');

const productRoutes = require('./src/routes/productRoutes');

const app = express();

app.use(express.json());

// usar rutas
app.use('/api', productRoutes);

app.get('/', (req, res) => {
    res.send('API de Inventario funcionando');
});

app.listen(3000, () => {
    console.log('Servidor corriendo en http://localhost:3000');
});