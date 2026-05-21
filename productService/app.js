require('dotenv').config();
const { listenEvent } = require("./config/queue");
const express = require('express');

const productRoutes =
require('./routes/productRoutes');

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
app.use('/api/products', productRoutes);

/*
========================
DEFAULT ROUTE
========================
*/
app.get('/', (req, res) => {

    res.send('Product Service Running');

});

module.exports = app;
listenEvent("UPDATE_PRODUCT_STOCK", updateStock);


async function updateStock(data) {
 await ProductModel.updateStock(data.id, data.stock);
}
