const express = require('express');
const cors = require('cors');

const app = express();

// Middleware
app.use(express.json());
app.use(cors({ origin: '*' })); // Allow all origins for the hackathon

// Routes
app.use('/api/incidents', require('./routes/incident'));

// Health Check Route
app.get('/', (req, res) => {
    res.status(200).json({ status: 'ok', message: 'Incident Platform Backend is running' });
});

// 404 Handler
app.use((req, res, next) => {
    res.status(404).json({ message: 'Route not found' });
});

// Global Error Handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: 'Internal Server Error', error: err.message });
});

module.exports = app;
