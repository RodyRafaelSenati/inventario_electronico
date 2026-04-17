const db = require('../db/database');

// Crear producto
const createProduct = (req, res) => {
    if (!req.body) {
        return res.status(400).json({
            error: 'No se envió body en la petición'
        });
    }

    const { nombre, descripcion, precio, stock } = req.body;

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

const getProducts = (req, res) => {
    const query = `SELECT * FROM productos`;

    db.all(query, [], (err, rows) => {
        if (err) {
            return res.status(500).json({
                error: 'Error al obtener productos'
            });
        }

        res.json(rows);
    });
};

module.exports = {
    createProduct,
    getProducts
};