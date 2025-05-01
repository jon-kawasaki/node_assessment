const fs = require('fs');
const path = require('path');
const { Sequelize, DataTypes } = require('sequelize');

// Use an in-memory database for tests
const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: process.env.NODE_ENV === 'test'
      ? path.resolve(__dirname, '../../employee_test.db') // In-memory SQLite for testing
      : path.resolve(__dirname, '../../employee.db'), // Use actual database for production
  });

const db = {};

// Load all model files (except index.js itself)
fs.readdirSync(__dirname)
  .filter(file => file !== 'index.js' && file.endsWith('.js'))
  .forEach(file => {
    const model = require(path.join(__dirname, file))(sequelize, DataTypes);
    db[model.name] = model;
  });

// Setup associations
Object.keys(db).forEach(modelName => {
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
});

db.sequelize = sequelize;
db.Sequelize = Sequelize;

module.exports = db;
