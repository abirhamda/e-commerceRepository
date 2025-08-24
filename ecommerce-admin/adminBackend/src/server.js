const express = require('express');
const cors = require('cors');
require('dotenv').config();

// Import de la configuration de la base de données
require('./config/database');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware CORS configuré correctement
app.use(cors());

app.use(express.json());

// Routes
app.use('/api/categories', require('./api/routes/categories'));

// Route de test
app.get('/', (req, res) => {
  res.json({ 
    message: 'API e-commerce admin - CRUD Catégories',
    version: '1.0.0'
  });
});

// Gestion des routes non trouvées
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route non trouvée' });
});

// Gestion des erreurs
app.use((err, req, res, next) => {
  console.error('Erreur serveur:', err);
  res.status(500).json({ error: 'Erreur interne du serveur' });
});

// Démarrage du serveur
app.listen(PORT, () => {
  console.log(`🚀 Serveur démarré sur le port ${PORT}`);
  console.log(`📊 API disponible sur: http://localhost:${PORT}`);
  console.log(`🌐 CORS autorisé pour: http://localhost:3000`);
});