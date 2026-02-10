const express = require('express');
const cors = require('cors');
const pool = require('./db');

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Serveur Neo-Factory en ligne ! 🏭');
});

// Exemple de requête pour tester la connexion à la base de données
app.get('/api/test-db', async (req, res) => {
    try {

        const result = await pool.query('SELECT * FROM buildings_catalog');
        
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