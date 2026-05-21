require('dotenv').config();

const express = require('express');

const transactionRoutes =
    require('./routes/transactionRoutes');

const app = express();

app.use(express.json());

app.use('/api/transactions', transactionRoutes);

const PORT = process.env.PORT || 3004;

app.listen(PORT, () => {
    console.log(
        `Transaction Service running on port ${PORT}`
    );

    console.log(
        'CUSTOMER_SERVICE_URL =',
        process.env.CUSTOMER_SERVICE_URL
    );

    console.log(
        'PRODUCT_SERVICE_URL =',
        process.env.PRODUCT_SERVICE_URL
    );
});