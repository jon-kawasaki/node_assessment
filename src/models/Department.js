module.exports = (sequelize, DataTypes) => {
    const Department = sequelize.define('Department', {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      created_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: sequelize.literal('CURRENT_TIMESTAMP'),
      },
      updated_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: sequelize.literal('CURRENT_TIMESTAMP'),
      },
    }, {
      tableName: 'Departments',
      timestamps: false, // since created_at and updated_at are manually handled
      underscored: true, // for snake_case column names
    });
  
    Department.associate = (models) => {
      // Associations can be defined here
      Department.hasMany(models.Employee, {
        foreignKey: 'department_id',
        onDelete: 'SET NULL',
      });
    };
  
    return Department;
  };
  