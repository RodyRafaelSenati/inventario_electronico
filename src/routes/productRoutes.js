const express = require('express');
const router = express.Router();

const { createProduct, getProducts, updateProduct } = require('../controllers/productController');

// UPDATE
router.put('/productos/:id', updateProduct);

// CREATE
router.post('/productos', createProduct);

// READ
router.get('/productos', getProducts);

module.exports = router;