'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class Type extends Model {
        static associate(models) {
            Type.hasMany(models.Car, {
                foreignKey: 'typeId',
                onUpdate: 'CASCADE',
                onDelete: 'SET NULL',
            });
        }
    }
    Type.init(
        {
            title: {
                type: DataTypes.STRING,
                unique: true,
                allowNull: false,
            },
            image: {
                type: DataTypes.STRING,
            },
        },
        {
            sequelize,
            modelName: 'Type',
            tableName: 'types',
            underscored: true,
        },
    );
    return Type;
};
