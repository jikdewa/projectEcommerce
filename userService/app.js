require('dotenv').config();

const express = require('express');

const userRoutes =
require('./routes/userRoutes');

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
app.use('/api/users', userRoutes);

/*
========================
DEFAULT ROUTE
========================
*/
// app.get('/', (req, res) => {

//     res.send('User Service Running');

// });

module.exports = app;