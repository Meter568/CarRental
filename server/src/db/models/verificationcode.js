'use strict';
const { Model } = require('sequelize');
const { VERIFICATION_CODE_TYPES } = require('../../constants');

const verificationCodeTypes = Object.values(VERIFICATION_CODE_TYPES);

module.exports = (sequelize, DataTypes) => {
    class VerificationCode extends Model {
        static associate(models) {}
    }
    VerificationCode.init(
        {
            email: DataTypes.STRING,
            code: DataTypes.STRING,
            type: DataTypes.ENUM(...verificationCodeTypes),
            expiresAt: DataTypes.DATE,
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
