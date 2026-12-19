const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');

require('dotenv').config();

// Use Render's environment variable when deployed.
// Otherwise, use the local CA certificate file.
const caCertificate = process.env.DB_CA_CERT ||
    fs.readFileSync(
        path.join(__dirname, '../certs/ca.pem'),
        'utf8'
    );

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT,
    ssl: {
        ca: caCertificate
    },
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

module.exports = pool;