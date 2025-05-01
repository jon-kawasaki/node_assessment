module.exports = {
  up: async (queryInterface, Sequelize) => {
    // First, insert the departments
    await queryInterface.bulkInsert('Departments', [
      { name: 'Engineering', created_at: new Date(), updated_at: new Date() },
      { name: 'Marketing', created_at: new Date(), updated_at: new Date() },
      { name: 'HR', created_at: new Date(), updated_at: new Date() }
    ], {});

    // Then, insert the addresses
    await queryInterface.bulkInsert('Addresses', [
      {
        street: '123 Main St',
        city: 'City A',
        state: 'State X',
        postal_code: '12345',
        country: 'Country Y',
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        street: '456 Oak Ave',
        city: 'City B',
        state: 'State Z',
        postal_code: '67890',
        country: 'Country W',
        created_at: new Date(),
        updated_at: new Date(),
      }
    ], {});

    // After inserting departments and addresses, insert employees
    await queryInterface.bulkInsert('Employees', [
      {
        first_name: 'John',
        last_name: 'Doe',
        hire_date: new Date('2020-01-01'),
        department_id: 1, // Engineering
        address_id: 1, // Reference to address id 1
        phone: '123-456-7890',
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        first_name: 'Jane',
        last_name: 'Smith',
        hire_date: new Date('2019-05-15'),
        department_id: 2, // Marketing
        address_id: 2, // Reference to address id 2
        phone: '987-654-3210',
        created_at: new Date(),
        updated_at: new Date(),
      }
    ], {});
  },

  down: async (queryInterface, Sequelize) => {
    // If seeding fails or needs to be reversed, delete the data in reverse order
    await queryInterface.bulkDelete('Employees', null, {});
    await queryInterface.bulkDelete('Addresses', null, {});
    await queryInterface.bulkDelete('Departments', null, {});
  }
};
