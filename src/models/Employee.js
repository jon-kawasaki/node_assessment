// src/models/Employee.js
module.exports = (sequelize, DataTypes) => {
    const Employee = sequelize.define('Employee', {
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
      phone: {
        type: DataTypes.STRING,
        allowNull: false,
      },
    });
  
    Employee.associate = (models) => {
      Employee.belongsTo(models.Department, {
        foreignKey: 'department_id',
        as: 'department',
      });
    };
  
    return Employee;
  };
  