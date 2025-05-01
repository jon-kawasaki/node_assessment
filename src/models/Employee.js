module.exports = (sequelize, DataTypes) => {
    const Employee = sequelize.define('Employee', {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      first_name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      last_name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      hire_date: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      department_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      address_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      phone: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      created_at: {
        type: DataTypes.DATE,
        defaultValue: sequelize.literal('CURRENT_TIMESTAMP'),
        allowNull: false,
      },
      updated_at: {
        type: DataTypes.DATE,
        defaultValue: sequelize.literal('CURRENT_TIMESTAMP'),
        allowNull: false,
      },
    }, {
      tableName: 'Employees',
      timestamps: false, // since created_at and updated_at are manually handled
      underscored: true, // for snake_case column names
    });
  
    Employee.associate = (models) => {
      // Associations can be defined here
      Employee.belongsTo(models.Department, {
        foreignKey: 'department_id',
        onDelete: 'SET NULL',
      });
      Employee.belongsTo(models.Address, {
        foreignKey: 'address_id',
        onDelete: 'SET NULL',
      });
    };
  
    return Employee;
  };
  