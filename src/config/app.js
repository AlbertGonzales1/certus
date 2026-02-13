const express = require('express');
const cors = require('cors'); // ← Agregar
const userRoutes = require('../routes/user.routes');

const app = express();

// middlewares
app.use(cors()); // ← AGREGAR para frontend
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// endpoints
app.use('/user', userRoutes);

module.exports = app;
