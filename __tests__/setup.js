const { sequelize } = require('../src/models'); // Sequelize instance from your models

beforeAll(async () => {
  await sequelize.sync(); // Sync the models with the database
  // Optionally, clear out any existing data before tests
  await sequelize.truncate({ cascade: true });
});

afterAll(async () => {
  await sequelize.close(); // Close the connection after tests
});
