const express = require('express');

const router = express.Router();

const TransactionController =
    require('../controllers/transactionController');

// CREATE
router.post(
    '/',
    TransactionController.createTransaction
);

// GET ALL
router.get(
    '/',
    TransactionController.getAllTransactions
);

// GET BY CUSTOMER
router.get(
    '/customer/:customerId',
    TransactionController.getTransactionsByCustomerId
);

// GET BY ID
router.get(
    '/:id',
    TransactionController.getTransactionById
);

// UPDATE STATUS
router.put(
    '/:id/status',
    TransactionController.updateTransactionStatus
);

// DELETE
router.delete(
    '/:id',
    TransactionController.deleteTransaction
);

module.exports = router;