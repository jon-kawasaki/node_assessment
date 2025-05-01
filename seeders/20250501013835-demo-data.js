module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.bulkInsert('Departments', [
      { name: 'Engineering' },
      { name: 'Marketing' },
      { name: 'HR' }
    ], {});

    await queryInterface.bulkInsert('Addresses', [
      { street: '123 Main St', city: 'City A', state: 'State X', country: 'Country Y', postal_code: '12345' },
      { street: '456 Oak Ave', city: 'City B', state: 'State Z', country: 'Country W', postal_code: '67890' }
    ], {});
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('Departments', null, {});
    await queryInterface.bulkDelete('Addresses', null, {});
  }
};
