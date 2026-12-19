const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const studentRoutes = require('./routes/studentRoutes');
const db = require('./config/db');

// Middleware
app.use(cors({
    origin: process.env.FRONTEND_URL
}));

app.use(express.json());

// API Routes
app.use('/api/students', studentRoutes);

// Home route
app.get('/', (req, res) => {
    res.send('STUDIFY Student Management API is running!');
});

// Database connection test
app.get('/test-db', async (req, res) => {
    try {
        const connection = await db.getConnection();

        connection.release();

        res.status(200).json({
            message: 'MySQL Database Connected Successfully!'
        });

    } catch (error) {
        console.error('Database Connection Failed:', error.message);

        res.status(500).json({
            message: 'Database Connection Failed'
        });
    }
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, '0.0.0.0', () => {
    console.log(`STUDIFY API running on port ${PORT}`);
});