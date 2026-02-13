const express = require('express');
const cors = require('cors');
const userRoutes = require('./routes/user.routes');

const app = express();

// Middlewares
app.use(cors()); // ← Para frontend
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Endpoints
app.use('/user', userRoutes);

module.exports = app;

