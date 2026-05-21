require('dotenv').config();
config {listenEvent} = require("./config/queue");
const express = require('express');

const transactionRoutes =
require('./routes/transactionRoutes');
const { listenEvent } = require('./config/queue');

const app = express();

/*
========================
MIDDLEWARE
========================
*/
app.use(express.json());

/*
========================
ROUTES
========================
*/
app.use('/api/transactions', transactionRoutes);

/*
========================
DEFAULT ROUTE
========================
*/
app.get('/', (req, res) => {

    res.send('Transaction Service Running');

});

module.exports = app;




async function initRabitMQ(data) {
    listenEvent("CREATE_CUSTOMER", createCustomer);
listenEvent("UPDATE_CUSTOMER", updateCustomer);
listenEvent("CREATE_PRODUCT", createProduct);
listenEvent("UPDATE_PRODUCT", updateProduct);
};

async function createCustomer(data) {
 await CustomerModel.create(data.id, data.name, data.email);
}
async function updateCustomer(data) {
 await CustomerModel.update(data.id, data.name, data.email);
}


async function createProduct(data) {
 await ProductModel.create(data.id, data.name, data.imageUrl);
}
async function updateProduct(data) {
 await ProductModel.update(data.id, data.name, data.imageUrl);
}

const PORT = process.env.PORT || 3003;
app.listen(PORT, () => {
    console.log(`Transaction Service running on port ${PORT}`);
    initRabitMQ();
});