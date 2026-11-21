'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class Transmission extends Model {
        static associate(models) {
            Transmission.hasMany(models.Car, {
                foreignKey: 'transmissionId',
                onUpdate: 'CASCADE',
                onDelete: 'SET NULL',
            });
        }
    }
    Transmission.init(
        {
            title: {
                type: DataTypes.STRING,
                unique: true,
                allowNull: false,
            },
        },
        {
            sequelize,
            modelName: 'Transmission',
            tableName: 'transmissions',
            underscored: true,
        },
    );
    return Transmission;
};
