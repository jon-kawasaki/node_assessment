// I first designed addresss table in more detail, but I'm gonna just use street to provide simplicity
module.exports = (sequelize, DataTypes) => {
    const Address = sequelize.define('Address', {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      street: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      city: {
        type: DataTypes.STRING,
        //allowNull: false,
      },
      state: {
        type: DataTypes.STRING,
        //allowNull: false,
      },
      postal_code: {
        type: DataTypes.STRING,
        //allowNull: false,
      },
      country: {
        type: DataTypes.STRING,
        //allowNull: false,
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
      tableName: 'Addresses',
      timestamps: false, // since created_at and updated_at are manually handled
      underscored: true, // for snake_case column names
    });
  
    Address.associate = (models) => {
      // Associations can be defined here
      Address.hasOne(models.Employee, {
        foreignKey: 'address_id',
        onDelete: 'SET NULL',
      });
    };
  
    return Address;
  };
  