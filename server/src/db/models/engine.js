'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class Engine extends Model {
        static associate(models) {
            Engine.hasMany(models.Car, {
                foreignKey: 'engineId',
                onUpdate: 'CASCADE',
                onDelete: 'SET NULL',
            });
        }
    }
    Engine.init(
        {
            title: {
                type: DataTypes.STRING,
                unique: true,
                allowNull: false,
            },
        },
        {
            sequelize,
            modelName: 'Engine',
            tableName: 'engines',
            underscored: true,
        },
    );
    return Engine;
};
