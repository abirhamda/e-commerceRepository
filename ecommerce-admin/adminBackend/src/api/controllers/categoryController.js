const Category = require('../models/Category');

// Créer une catégorie
exports.createCategory = (req, res) => {
  const { name, description } = req.body;
  
  if (!name) {
    return res.status(400).json({ error: 'Le nom est requis' });
  }

  Category.create(name, description, (err, results) => {
    if (err) {
      return res.status(500).json({ error: 'Erreur serveur' });
    }
    res.status(201).json({ 
      message: 'Catégorie créée avec succès', 
      id: results.insertId 
    });
  });
};

// Récupérer toutes les catégories
exports.getAllCategories = (req, res) => {
  Category.getAll((err, results) => {
    if (err) {
      return res.status(500).json({ error: 'Erreur serveur' });
    }
    res.json(results);
  });
};

// Récupérer une catégorie par ID
exports.getCategoryById = (req, res) => {
  const { id } = req.params;
  
  Category.getById(id, (err, results) => {
    if (err) {
      return res.status(500).json({ error: 'Erreur serveur' });
    }
    if (results.length === 0) {
      return res.status(404).json({ error: 'Catégorie non trouvée' });
    }
    res.json(results[0]);
  });
};

// Mettre à jour une catégorie
exports.updateCategory = (req, res) => {
  const { id } = req.params;
  const { name, description } = req.body;

  if (!name) {
    return res.status(400).json({ error: 'Le nom est requis' });
  }

  Category.update(id, name, description, (err, results) => {
    if (err) {
      return res.status(500).json({ error: 'Erreur serveur' });
    }
    if (results.affectedRows === 0) {
      return res.status(404).json({ error: 'Catégorie non trouvée' });
    }
    res.json({ message: 'Catégorie mise à jour avec succès' });
  });
};

// Supprimer une catégorie
exports.deleteCategory = (req, res) => {
  const { id } = req.params;

  Category.delete(id, (err, results) => {
    if (err) {
      return res.status(500).json({ error: 'Erreur serveur' });
    }
    if (results.affectedRows === 0) {
      return res.status(404).json({ error: 'Catégorie non trouvée' });
    }
    res.json({ message: 'Catégorie supprimée avec succès' });
  });
};