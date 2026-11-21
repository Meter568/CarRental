'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class VerificationCode extends Model {
        static associate(models) {}
    }
    VerificationCode.init(
        {
            email: DataTypes.STRING,
            code: DataTypes.STRING,
            type: DataTypes.ENUM('registration', 'password_reset', 'email_change'),
            expiresAt: DataTypes.DATE,
            isUsed: DataTypes.BOOLEAN,
        },
        {
            sequelize,
            modelName: 'VerificationCode',
            tableName: 'verification_codes',
            underscored: true,
        },
    );
    return VerificationCode;
};
