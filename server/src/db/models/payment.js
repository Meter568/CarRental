'use strict';
const { Model } = require('sequelize');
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
                type: DataTypes.ENUM('cash', 'card'),
                allowNull: false,
            },
            stripePaymentIntentId: {
                type: DataTypes.STRING,
                unique: true,
            },
            status: {
                type: DataTypes.ENUM('pending', 'succeeded', 'cancelled'),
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
