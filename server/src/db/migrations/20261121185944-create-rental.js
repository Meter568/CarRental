'use strict';

const { RENTAL_STATUS } = require('../../constants');

const rentalStatus = Object.values(RENTAL_STATUS);

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('rentals', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER,
            },
            user_id: {
                type: Sequelize.INTEGER,
                references: {
                    model: 'users',
                    key: 'id',
                },
                onUpdate: 'CASCADE',
                onDelete: 'CASCADE',
            },
            car_id: {
                type: Sequelize.INTEGER,
                references: {
                    model: 'cars',
                    key: 'id',
                },
                onUpdate: 'CASCADE',
                onDelete: 'SET NULL',
            },
            status: {
                type: Sequelize.ENUM(...rentalStatus),
                allowNull: false,
            },
            total_amount: {
                type: Sequelize.DECIMAL(10, 2),
                allowNull: false,
            },
            location_id: {
                type: Sequelize.INTEGER,
                references: {
                    model: 'locations',
                    key: 'id',
                },
                onUpdate: 'CASCADE',
                onDelete: 'SET NULL',
            },
            pick_up_date: {
                type: Sequelize.DATE,
                allowNull: false,
            },
            return_date: {
                type: Sequelize.DATE,
                allowNull: false,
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
        await queryInterface.dropTable('rentals');
        await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_rentals_status";');
    },
};
