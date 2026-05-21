require('dotenv').config();

const express = require('express');

const customerRoutes =
require('./routes/customerRoutes');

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
app.use('/api/customers', customerRoutes);

/*
========================
DEFAULT ROUTE
========================
*/
app.get('/', (req, res) => {

    res.send('Customer Service Running');

});

module.exports = app;