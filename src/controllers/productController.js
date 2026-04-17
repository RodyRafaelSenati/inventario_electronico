const db = require('../db/database');

// Crear producto
const createProduct = (req, res) => {
    const { nombre, descripcion, precio, stock } = req.body;

    // Validación básica
    if (!nombre || !precio || stock == null) {
        return res.status(400).json({
            error: 'Nombre, precio y stock son obligatorios'
        });
    }

    const query = `
        INSERT INTO productos (nombre, descripcion, precio, stock)
        VALUES (?, ?, ?, ?)
    `;

    db.run(query, [nombre, descripcion, precio, stock], function (err) {
        if (err) {
            return res.status(500).json({
                error: 'Error al crear producto'
            });
        }

        res.status(201).json({
            message: 'Producto creado',
            id: this.lastID
        });
    });
};

module.exports = {
    createProduct
};