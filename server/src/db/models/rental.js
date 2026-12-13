'use strict';
const { Model } = require('sequelize');
const { RENTAL_STATUS } = require('../../constants');

const rentalStatus = Object.values(RENTAL_STATUS);

module.exports = (sequelize, DataTypes) => {
    class Rental extends Model {
        static associate(models) {
            Rental.belongsTo(models.User, { foreignKey: 'userId' });
            Rental.belongsTo(models.Car, { foreignKey: 'carId' });
            Rental.belongsTo(models.Location, { foreignKey: 'locationId' });
            Rental.hasMany(models.Payment, {
                foreignKey: 'rentalId',
                onUpdate: 'CASCADE',
                onDelete: 'CASCADE',
            });
        }
    }
    Rental.init(
        {
            userId: DataTypes.INTEGER,
            carId: DataTypes.INTEGER,
            status: {
                type: DataTypes.ENUM(...rentalStatus),
                allowNull: false,
            },
            totalAmount: {
                type: DataTypes.DECIMAL(10, 2),
                allowNull: false,
            },
            locationId: DataTypes.INTEGER,
            pickUpDate: {
                type: DataTypes.DATE,
                allowNull: false,
            },
            returnDate: {
                type: DataTypes.DATE,
                allowNull: false,
            },
        },
        {
            sequelize,
            modelName: 'Rental',
            tableName: 'rentals',
            underscored: true,
        },
    );
    return Rental;
};
