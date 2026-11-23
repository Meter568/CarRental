'use strict';

const { brands } = require('../../constants/data');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.bulkInsert('brands', brands, {});
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.bulkDelete('brands', null, {});
        await queryInterface.sequelize.query('ALTER SEQUENCE "brands_id_seq" RESTART WITH 1');
    },
};
