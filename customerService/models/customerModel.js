const db = require('../config/db');

const CustomerModel = {

    findById: async (id) => {

        const [rows] = await db.query(
            'SELECT * FROM customers WHERE id = ?',
            [id]
        );

        return rows[0];
    },

    findByUserId: async (userId) => {

        const [rows] = await db.query(
            'SELECT * FROM customers WHERE user_id = ?',
            [userId]
        );

        return rows[0];
    },

    getAll: async () => {

        const [rows] = await db.query(
            'SELECT * FROM customers'
        );

        return rows;
    },

    create: async (userId, name, email, phone, address) => {

        const [result] = await db.query(
            `INSERT INTO customers (user_id, name, email, phone, address)
             VALUES (?, ?, ?, ?, ?)`,
            [userId, name, email, phone, address]
        );

        return result.insertId;
    },

    update: async (id, name, email, phone, address) => {

        const [result] = await db.query(
            `UPDATE customers 
             SET name=?, email=?, phone=?, address=? 
             WHERE id=?`,
            [name, email, phone, address, id]
        );

        return result.affectedRows;
    },

    delete: async (id) => {

        const [result] = await db.query(
            'DELETE FROM customers WHERE id=?',
            [id]
        );

        return result.affectedRows;
    }
};

module.exports = CustomerModel;