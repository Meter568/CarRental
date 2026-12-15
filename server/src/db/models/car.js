'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class Car extends Model {
        static associate(models) {
            Car.belongsTo(models.Brand, { foreignKey: 'brandId' });
            Car.belongsTo(models.Type, { foreignKey: 'typeId' });
            Car.belongsTo(models.Engine, { foreignKey: 'engineId' });
            Car.belongsTo(models.Transmission, { foreignKey: 'transmissionId' });
            Car.hasMany(models.Rental, {
                foreignKey: 'carId',
                onUpdate: 'CASCADE',
                onDelete: 'SET NULL',
            });
        }
    }
    Car.init(
        {
            brandId: DataTypes.INTEGER,
            model: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            typeId: DataTypes.INTEGER,
            year: {
                type: DataTypes.INTEGER,
                allowNull: false,
            },
            color: {
                type: DataTypes.STRING(100),
                allowNull: false,
            },
            engineId: DataTypes.INTEGER,
            transmissionId: DataTypes.INTEGER,
            seats: {
                type: DataTypes.INTEGER,
                allowNull: false,
            },
            vin: {
                type: DataTypes.STRING(17),
                unique: true,
                allowNull: false,
            },
            licensePlate: {
                type: DataTypes.STRING(20),
                unique: true,
                allowNull: false,
            },
            pricePerDay: {
                type: DataTypes.DECIMAL(10, 2),
                allowNull: false,
            },
            image: DataTypes.STRING,
            description: DataTypes.TEXT,
            isAvailable: {
                type: DataTypes.BOOLEAN,
                defaultValue: true,
            },
        },
        {
            sequelize,
            modelName: 'Car',
            tableName: 'cars',
            underscored: true,
        },
    );
    return Car;
};
