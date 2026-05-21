require('dotenv').config();
console.log(process.env.USER_SERVICE);
const express = require('express');

const cors = require('cors');

const {
    createProxyMiddleware
} = require('http-proxy-middleware');

const app = express();

/*
========================
MIDDLEWARE
========================
*/
app.use(cors());

/*
========================
USER SERVICE
========================
*/
app.use(
  '/api/users',
  createProxyMiddleware({
    target: process.env.USER_SERVICE,
    changeOrigin: true,

    pathRewrite: (path, req) => {
      return '/api/users' + path;
    }
  })
);

/*
========================
CUSTOMER SERVICE
========================
*/
app.use(
    '/api/customers',
    createProxyMiddleware({
        target: process.env.CUSTOMER_SERVICE,
        changeOrigin: true,

        pathRewrite: (path, req) => {
      return '/api/customers' + path;
    }
    })
);

/*
========================
PRODUCT SERVICE
========================
*/
app.use(
    '/api/products',
    createProxyMiddleware({
        target: process.env.PRODUCT_SERVICE,
        changeOrigin: true,

        pathRewrite: (path, req) => {
        return '/api/products' + path;
        }
    })
);

/*
========================
TRANSACTION SERVICE
========================
*/
app.use(
    '/api/transactions',
    createProxyMiddleware({
        target: process.env.TRANSACTION_SERVICE,
        changeOrigin: true,
        
        pathRewrite: (path, req) => {
            return '/api/transactions' + path;
        }
    })
);

/*
========================
DEFAULT ROUTE
========================
*/
app.get('/', (req, res) => {

    res.send('API Gateway Running');

});

module.exports = app;