'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class User extends Model {
        static associate(models) {
            User.hasMany(models.Rental, {
                foreignKey: 'userId',
                onUpdate: 'CASCADE',
                onDelete: 'CASCADE',
            });
            User.hasMany(models.Token, { foreignKey: 'userId', onUpdate: 'CASCADE', onDelete: 'CASCADE' });
        }
    }
    User.init(
        {
            fullName: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            email: {
                type: DataTypes.STRING,
                unique: true,
                allowNull: false,
            },
            age: {
                type: DataTypes.INTEGER,
                allowNull: false,
            },
            sex: {
                type: DataTypes.ENUM('male', 'female', 'helicopter'),
                allowNull: false,
            },
            password: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            image: {
                type: DataTypes.STRING,
            },
            role: {
                type: DataTypes.ENUM('super_admin', 'admin', 'user'),
                allowNull: false,
            },
            isBlocked: {
                type: DataTypes.BOOLEAN,
                defaultValue: false,
            },
        },
        {
            sequelize,
            modelName: 'User',
            tableName: 'users',
            underscored: true,
        },
    );
    return User;
};
