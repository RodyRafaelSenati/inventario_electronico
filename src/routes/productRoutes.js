const express = require('express');
const router = express.Router();

const { createProduct, getProducts, updateProduct, deleteProduct } = require('../controllers/productController');

// DELETE
router.delete('/productos/:id', deleteProduct);

// UPDATE
router.put('/productos/:id', updateProduct);

// CREATE
router.post('/productos', createProduct);

// READ
router.get('/productos', getProducts);

module.exports = router;