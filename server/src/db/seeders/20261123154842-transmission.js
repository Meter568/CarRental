'use strict';

const { transmissions } = require('../../constants/data');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.bulkInsert('transmissions', transmissions, {});
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.bulkDelete('transmissions', null, {});
        await queryInterface.sequelize.query('ALTER SEQUENCE "transmissions_id_seq" RESTART WITH 1');
    },
};
