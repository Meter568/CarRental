'use strict';

const { locations } = require('../../constants/data');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.bulkInsert('locations', locations, {});
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.bulkDelete('locations', null, {});
        await queryInterface.sequelize.query('ALTER SEQUENCE "locations_id_seq" RESTART WITH 1');
    },
};
