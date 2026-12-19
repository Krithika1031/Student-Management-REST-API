const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const studentRoutes = require('./routes/studentRoutes');
const db = require('./config/db');

// Middleware
app.use(cors());
app.use(express.json());
app.use('/api/students', studentRoutes);

// Test route
app.get('/', (req, res) => {
    res.send('STUDIFY Student Management API is running!');
});
// Test MySQL connection
app.get('/test-db', async (req, res) => {
    try {
        const connection = await db.getConnection();

        console.log('MySQL Database Connected Successfully!');

        connection.release();

        res.send('MySQL Database Connected Successfully!');
    } catch (error) {
        console.error('Database Connection Failed:', error.message);

        res.status(500).send('Database Connection Failed');
    }
});

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});