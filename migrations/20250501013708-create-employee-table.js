module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('Employees', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      first_name: {
        type: Sequelize.STRING,
        allowNull: false
      },
      last_name: {
        type: Sequelize.STRING,
        allowNull: false
      },
      hire_date: {
        type: Sequelize.DATE,
        allowNull: false
      },
      department_id: {
        type: Sequelize.INTEGER,
        references: {
          model: 'Departments', // references the Departments table
          key: 'id'
        },
        allowNull: false
      },
      address_id: {
        type: Sequelize.INTEGER,
        references: {
          model: 'Addresses', // references the Addresses table
          key: 'id'
        },
        allowNull: false
      },
      phone: {
        type: Sequelize.STRING,
        allowNull: false
      },
    });
  },
  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('Employees');
  }
};
