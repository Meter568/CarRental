'use strict';

const { types } = require('../../constants/data');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.bulkInsert('types', types, {});
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.bulkDelete('types', null, {});
        await queryInterface.sequelize.query('ALTER SEQUENCE "types_id_seq" RESTART WITH 1');
    },
};
