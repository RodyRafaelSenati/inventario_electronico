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

// Actualizar producto
const updateProduct = (req, res) => {
    const { id } = req.params;
    const { nombre, descripcion, precio, stock } = req.body;

    if (!nombre || !precio || stock == null) {
        return res.status(400).json({
            error: 'Nombre, precio y stock son obligatorios'
        });
    }

    const query = `
        UPDATE productos
        SET nombre = ?, descripcion = ?, precio = ?, stock = ?
        WHERE id = ?
    `;

    db.run(query, [nombre, descripcion, precio, stock, id], function (err) {
        if (err) {
            return res.status(500).json({
                error: 'Error al actualizar producto'
            });
        }

        if (this.changes === 0) {
            return res.status(404).json({
                error: 'Producto no encontrado'
            });
        }

        res.json({
            message: 'Producto actualizado'
        });
    });
};

// Eliminar producto
const deleteProduct = (req, res) => {
    const { id } = req.params;

    const query = `DELETE FROM productos WHERE id = ?`;

    db.run(query, [id], function (err) {
        if (err) {
            return res.status(500).json({
                error: 'Error al eliminar producto'
            });
        }

        if (this.changes === 0) {
            return res.status(404).json({
                error: 'Producto no encontrado'
            });
        }

        res.json({
            message: 'Producto eliminado'
        });
    });
};

// Obtener productos (con búsqueda opcional)
const getProducts = (req, res) => {
    const { nombre } = req.query;

    let query = `SELECT * FROM productos`;
    let params = [];

    if (nombre) {
        query += ` WHERE LOWER(nombre) LIKE LOWER(?)`;
        params.push(`%${nombre}%`);
    }

    query += ` ORDER BY id DESC`;

    db.all(query, params, (err, rows) => {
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
    updateProduct,
    deleteProduct,
    getProducts
};