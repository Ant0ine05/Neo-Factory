// db.js
require('dotenv').config();
const { Pool } = require('pg');

// Création de la connexion
const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
});
 
console.log("🔌 Tentative de connexion à PostgreSQL...");

module.exports = pool;