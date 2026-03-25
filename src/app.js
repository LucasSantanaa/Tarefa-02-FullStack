const express = require('express');
const userRoutes = require('./routes/index');
const CarRoutes = require('./routes/CarRoutes');
const logger = require('./middlewares/logger');

const app = express();

// Middleware JSON
app.use(express.json());

// Middleware global
app.use(logger);

// Rotas
app.use('/users', userRoutes);
app.use('/cars', CarRoutes);

module.exports = app;