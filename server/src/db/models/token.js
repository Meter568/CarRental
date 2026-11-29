'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class Token extends Model {
        static associate(models) {
            Token.belongsTo(models.User, { foreignKey: 'userId' });
        }
    }
    Token.init(
        {
            userId: DataTypes.INTEGER,
            refreshToken: {
                type: DataTypes.STRING,
                allowNull: false,
            },
        },
        {
            sequelize,
            modelName: 'Token',
            tableName: 'tokens',
            underscored: true,
        },
    );
    return Token;
};
