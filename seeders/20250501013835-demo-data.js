module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Seed Departments
    await queryInterface.bulkInsert('Departments', [
      { name: 'Engineering', created_at: new Date(), updated_at: new Date() },
      { name: 'Marketing', created_at: new Date(), updated_at: new Date() },
      { name: 'HR', created_at: new Date(), updated_at: new Date() },
    ], {});

    // Seed Addresses
    await queryInterface.bulkInsert('Addresses', [
      { street: '123 Main St', city: 'City A', state: 'State X', country: 'Country Y', postal_code: '12345', created_at: new Date(), updated_at: new Date() },
      { street: '456 Oak Ave', city: 'City B', state: 'State Z', country: 'Country W', postal_code: '67890', created_at: new Date(), updated_at: new Date() },
    ], {});

    // Seed Employees (assuming department and address IDs are already known, e.g., 1 for Engineering, 1 for first address)
    await queryInterface.bulkInsert('Employees', [
      {
        first_name: 'John',
        last_name: 'Doe',
        hire_date: new Date('2020-01-15'),
        department_id: 1, // Engineering
        address_id: 1,    // Address 1
        phone: '555-1234',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        first_name: 'Jane',
        last_name: 'Smith',
        hire_date: new Date('2021-03-22'),
        department_id: 2, // Marketing
        address_id: 2,    // Address 2
        phone: '555-5678',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        first_name: 'Alice',
        last_name: 'Johnson',
        hire_date: new Date('2019-06-10'),
        department_id: 3, // HR
        address_id: 1,    // Address 1
        phone: '555-8765',
        created_at: new Date(),
        updated_at: new Date()
      }
    ], {});
  },

  down: async (queryInterface, Sequelize) => {
    // Delete Employees
    await queryInterface.bulkDelete('Employees', null, {});

    // Delete Addresses
    await queryInterface.bulkDelete('Addresses', null, {});

    // Delete Departments
    await queryInterface.bulkDelete('Departments', null, {});
  }
};
