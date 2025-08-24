const mysql = require('mysql2');
require('dotenv').config();

// Configuration de la connexion MySQL
const config = {
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 3307,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'ecommerce_db'
};

// Fonction pour obtenir une connexion
const getConnection = () => {
  return mysql.createConnection(config);
};

// Test de connexion automatique
const testConnection = getConnection();
testConnection.connect((err) => {
  if (err) {
    console.error('❌ Erreur connexion MySQL:', err);
  } else {
    console.log('✅ Connecté à MySQL');
    console.log(`📊 Port: ${config.port}`);
    console.log(`📊 Base: ${config.database}`);
    
    // Créer les tables
    const createTableQuery = `
      CREATE TABLE IF NOT EXISTS categories (
        id INT PRIMARY KEY AUTO_INCREMENT,
        name VARCHAR(255) NOT NULL,
        description TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `;
    
    testConnection.query(createTableQuery, (err) => {
      if (err) {
        console.error('❌ Erreur création table:', err);
      } else {
        console.log('✅ Table categories OK');
      }
      testConnection.end();
    });
  }
});

module.exports = { getConnection };