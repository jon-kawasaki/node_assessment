// src/models/Address.js
module.exports = (sequelize, DataTypes) => {
    const Address = sequelize.define('Address', {
      street: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      city: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      state: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      postal_code: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      country: {
        type: DataTypes.STRING,
        allowNull: false,
      },
    });
  
    Address.associate = (models) => {
      Address.belongsTo(models.Employee, {
        foreignKey: 'employee_id',
        as: 'employee',
      });
    };
  
    return Address;
  };
  