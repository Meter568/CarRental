'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class Brand extends Model {
        static associate(models) {
            Brand.belongsTo(models.Country, { foreignKey: 'countryId' });
            Brand.hasMany(models.Car, {
                foreignKey: 'brandId',
                onUpdate: 'CASCADE',
                onDelete: 'SET NULL',
            });
        }
    }
    Brand.init(
        {
            title: {
                type: DataTypes.STRING,
                unique: true,
                allowNull: false,
            },
            countryId: DataTypes.INTEGER,
        },
        {
            sequelize,
            modelName: 'Brand',
            tableName: 'brands',
            underscored: true,
        },
    );
    return Brand;
};
