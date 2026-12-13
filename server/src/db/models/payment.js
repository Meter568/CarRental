'use strict';
const { Model } = require('sequelize');
const { PAYMENT_STATUS, PAYMENT_METHOD } = require('../../constants');

const paymnetStatus = Object.values(PAYMENT_STATUS);
const paymentMethod = Object.values(PAYMENT_METHOD);

module.exports = (sequelize, DataTypes) => {
    class Payment extends Model {
        static associate(models) {
            Payment.belongsTo(models.Rental, { foreignKey: 'rentalId' });
        }
    }
    Payment.init(
        {
            rentalId: DataTypes.INTEGER,
            amount: {
                type: DataTypes.DECIMAL(10, 2),
                allowNull: false,
            },
            currency: {
                type: DataTypes.STRING,
                allowNull: false,
                defaultValue: 'USD',
            },
            paymentMethod: {
                type: DataTypes.ENUM(...paymentMethod),
                allowNull: false,
            },
            status: {
                type: DataTypes.ENUM(...paymnetStatus),
                allowNull: false,
            },
            paidAt: DataTypes.DATE,
        },
        {
            sequelize,
            modelName: 'Payment',
            tableName: 'payments',
            underscored: true,
        },
    );
    return Payment;
};
