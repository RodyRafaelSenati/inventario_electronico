const express = require('express');
const router = express.Router();

const { createProduct } = require('../controllers/productController');

// Ruta para crear producto
router.post('/productos', createProduct);

module.exports = router;