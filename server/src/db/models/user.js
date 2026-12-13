'use strict';
const { Model } = require('sequelize');
const { USER_SEX, USER_ROLES } = require('../../constants');

const userSex = Object.values(USER_SEX);
const userRoles = Object.values(USER_ROLES);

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
            phone: {
                type: DataTypes.STRING,
                unique: true,
                allowNull: false,
            },
            age: {
                type: DataTypes.INTEGER,
                allowNull: false,
            },
            sex: {
                type: DataTypes.ENUM(...userSex),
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
                type: DataTypes.ENUM(...userRoles),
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
