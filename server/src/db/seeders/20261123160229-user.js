'use strict';

const { users } = require('../../constants/data');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.bulkInsert('users', users, {});
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.bulkDelete('users', null, {});
        await queryInterface.sequelize.query('ALTER SEQUENCE "users_id_seq" RESTART WITH 1');
    },
};
