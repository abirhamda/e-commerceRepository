const { getConnection } = require('../../config/database');

class Category {
  // Toutes les méthodes
  static create(name, description, callback) {
    const connection = getConnection();
    const query = 'INSERT INTO categories (name, description) VALUES (?, ?)';
    connection.query(query, [name, description], (err, results) => {
      callback(err, results);
      connection.end(); // Fermer la connexion
    });
  }

  static getAll(callback) {
    const connection = getConnection();
    const query = 'SELECT * FROM categories ORDER BY created_at DESC';
    connection.query(query, (err, results) => {
      callback(err, results);
      connection.end(); // Fermer la connexion
    });
  }

  static getById(id, callback) {
    const connection = getConnection();
    const query = 'SELECT * FROM categories WHERE id = ?';
    connection.query(query, [id], (err, results) => {
      callback(err, results);
      connection.end(); // Fermer la connexion
    });
  }

  static update(id, name, description, callback) {
    const connection = getConnection();
    const query = 'UPDATE categories SET name = ?, description = ? WHERE id = ?';
    connection.query(query, [name, description, id], (err, results) => {
      callback(err, results);
      connection.end(); // Fermer la connexion
    });
  }

  static delete(id, callback) {
    const connection = getConnection();
    const query = 'DELETE FROM categories WHERE id = ?';
    connection.query(query, [id], (err, results) => {
      callback(err, results);
      connection.end(); // Fermer la connexion
    });
  }
}

module.exports = Category;