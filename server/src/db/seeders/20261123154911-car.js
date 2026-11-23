'use strict';

const { cars } = require('../../constants/data');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.bulkInsert('cars', cars, {});
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.bulkDelete('cars', null, {});
        await queryInterface.sequelize.query('ALTER SEQUENCE "cars_id_seq" RESTART WITH 1');
    },
};
