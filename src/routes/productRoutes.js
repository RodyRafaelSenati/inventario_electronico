const express = require('express');
const router = express.Router();

const { createProduct, getProducts } = require('../controllers/productController');

// CREATE
router.post('/productos', createProduct);

// READ
router.get('/productos', getProducts);

module.exports = router;