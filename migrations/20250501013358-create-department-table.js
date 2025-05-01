module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('Departments', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      name: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
      },
    });

    // Adding a foreign key constraint to the Employee table
    await queryInterface.addColumn('Employees', 'department_id', {
      type: Sequelize.INTEGER,
      allowNull: false,
      references: {
        model: 'Departments', // The Department table
        key: 'id', // The primary key of the Department table
      },
      onDelete: 'SET NULL', // In case a department is deleted, set department_id to null for employees
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('Departments');
    await queryInterface.removeColumn('Employees', 'department_id');
  },
};
