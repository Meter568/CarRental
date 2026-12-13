'use strict';

const { VERIFICATION_CODE_TYPES } = require('../../constants');

const verificationCodeTypes = Object.values(VERIFICATION_CODE_TYPES);

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('verification_codes', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER,
            },
            email: {
                type: Sequelize.STRING,
            },
            code: {
                type: Sequelize.STRING,
            },
            type: {
                type: Sequelize.ENUM(...verificationCodeTypes),
            },
            expires_at: {
                type: Sequelize.DATE,
            },
            created_at: {
                allowNull: false,
                type: Sequelize.DATE,
            },
            updated_at: {
                allowNull: false,
                type: Sequelize.DATE,
            },
        });
    },
    async down(queryInterface, Sequelize) {
        await queryInterface.dropTable('verification_codes');
    },
};
