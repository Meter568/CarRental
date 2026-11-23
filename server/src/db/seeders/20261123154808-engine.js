'use strict';

const { engines } = require('../../constants/data');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.bulkInsert('engines', engines, {});
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.bulkDelete('engines', null, {});
        await queryInterface.sequelize.query('ALTER SEQUENCE "engines_id_seq" RESTART WITH 1');
    },
};
