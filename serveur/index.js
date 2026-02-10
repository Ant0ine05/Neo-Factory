// index.js (mise à jour)
const express = require('express');
const cors = require('cors');
const pool = require('./db'); // On importe le pool de connexion

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

// 1. Test simple
app.get('/', (req, res) => {
    res.send('Serveur Neo-Factory en ligne ! 🏭');
});

// 2. Test RÉEL de la BDD
app.get('/api/test-db', async (req, res) => {
    try {
        // On demande à PostgreSQL la liste des bâtiments
        const result = await pool.query('SELECT * FROM buildings_catalog');
        
        // On renvoie le résultat au format JSON
        res.json({
            success: true,
            message: "Données récupérées !",
            data: result.rows
        });
    } catch (err) {
        console.error("❌ Erreur SQL :", err.message);
        res.status(500).json({ 
            success: false, 
            error: "Impossible de lire la base de données" 
        });
    }
});

app.listen(port, () => {
    console.log(`🚀 Serveur lancé sur http://localhost:${port}`);
});