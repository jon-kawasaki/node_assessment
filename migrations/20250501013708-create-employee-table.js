module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('Employees', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      first_name: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      last_name: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      hire_date: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      department_id: {
        type: Sequelize.INTEGER,
        references: {
          model: 'Departments', // references the Departments table
          key: 'id',
        },
        allowNull: false,
        onDelete: 'SET NULL', // Optionally, set to null if department is deleted
      },
      address_id: {
        type: Sequelize.INTEGER,
        references: {
          model: 'Addresses', // references the Addresses table
          key: 'id',
        },
        allowNull: false,
        onDelete: 'SET NULL', // Optionally, set to null if address is deleted
      },
      phone: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.fn('now'), // Automatically set creation timestamp
      },
      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.fn('now'), // Automatically set update timestamp
      },
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('Employees');
  }
};
