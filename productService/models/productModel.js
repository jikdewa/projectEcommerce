const db = require('../config/db');

const ProductModel = {

    // GET ALL PRODUCTS
    getAll: async () => {

        const query =
            'SELECT * FROM products';

        const [rows] =
            await db.execute(query);

        return rows;
    },

    // FIND PRODUCT BY ID
    findById: async (id) => {

        const query =
            'SELECT * FROM products WHERE id = ?';

        const [rows] = await db.execute(
            query,
            [id]
        );

        return rows[0];
    },

    // CREATE PRODUCT
    create: async (
        name,
        price,
        stock
    ) => {

        const query = `
            INSERT INTO products
            (name, price, stock)
            VALUES (?, ?, ?)
        `;

        const [result] = await db.execute(
            query,
            [
                name,
                price,
                stock
            ]
        );

        return result.insertId;
    },

    // UPDATE PRODUCT
    update: async (
        id,
        name,
        price,
        stock
    ) => {

        const query = `
            UPDATE products
            SET
                name = ?,
                price = ?,
                stock = ?
            WHERE id = ?
        `;

        const [result] = await db.execute(
            query,
            [
                name,
                price,
                stock,
                id
            ]
        );

        return result.affectedRows;
    },

    // DELETE PRODUCT
    delete: async (id) => {

        const query =
            'DELETE FROM products WHERE id = ?';

        const [result] = await db.execute(
            query,
            [id]
        );

        return result.affectedRows;
    }
};

module.exports = ProductModel;